import { useRef } from 'react'
import { useMutation } from '@tanstack/react-query'

import { fetchChatCompletion, fetchAidaily } from '@/apis'
import useChatStore from '@/models/useChartStore'
import useToast from '@/hooks/useToast'

export default function useAiChatStream() {
  const {
    setDailyInfo,
    addMessage,
    updateMessageContent,
    updateMessageStatus,
    regenerateMessage,
    setCurrentMessageId,
    updateMessageReasoning,
    startMessageReasoning,
    endMessageReasoning,
  } = useChatStore()
  const lastProcessedIndexRef = useRef(0)
  const bufferRef = useRef('') // 缓冲区处理不完整JSON
  const isReasoningActiveRef = useRef(false) // 当前是否在think中
  const toast = useToast()

  const endThinking = (id) => {
    if (isReasoningActiveRef.current) {
      endMessageReasoning(id)
      isReasoningActiveRef.current = false
    }
  }

  const { mutate: sendMessage } = useMutation({
    mutationFn: async ({ userInput, modelId, regenerateId = null }) => {
      // 重置处理状态
      lastProcessedIndexRef.current = 0
      bufferRef.current = ''
      isReasoningActiveRef.current = false

      let aiMessageId
      if (regenerateId) {
        regenerateMessage(regenerateId)
        aiMessageId = regenerateId
      } else {
        addMessage({
          role: 'user',
          content: userInput,
        })
        aiMessageId = addMessage({
          role: 'assistant',
          content: '',
          modelId,
          reasoning: '',
          isReasoning: false,
          reasoningTime: 0,
        })
      }
      setCurrentMessageId(aiMessageId)
      try {
        const currentMessages = useChatStore.getState().messages
        let messagesToSend // 上下文参数，重新生成时需要重新计算上下文参数
        if (regenerateId) {
          const targetIndex = currentMessages.findIndex((m) => m.id === regenerateId)
          messagesToSend = currentMessages
            .slice(0, targetIndex)
            .map((m) => ({ role: m.role, content: m.content }))
        } else {
          messagesToSend = currentMessages
            .slice(0, -1)
            .map((m) => ({ role: m.role, content: m.content }))
        }

        await fetchChatCompletion(
          {
            model: modelId,
            messages: messagesToSend,
            stream: true,
            temperature: 0.7, // 温度参数，后台控制，这里无实际意义
            max_tokens: 150, // 后台控制，这里无实际意义
          },
          (progressEvent) => {
            try {
              updateMessageStatus(aiMessageId, 'generating')
              const chunk = progressEvent.event.target.responseText

              // 只处理新增数据
              const newData = chunk.slice(lastProcessedIndexRef.current)
              lastProcessedIndexRef.current = chunk.length

              // 添加到缓冲区处理可能的分块JSON
              bufferRef.current += newData
              const lines = bufferRef.current.split('\n')
              bufferRef.current = lines.pop() || '' // 保留最后不完整的行

              let newContent = ''
              let newReasoning = ''
              for (const line of lines) {
                if (!line.trim()) continue

                if (line.startsWith('data: ')) {
                  const data = line.slice(6).trim()
                  if (data === '[DONE]') {
                    updateMessageStatus(aiMessageId, 'done')
                    // 最终结束时确保思考状态被正确结束
                    endThinking(aiMessageId)
                    continue
                  }

                  try {
                    const parsed = JSON.parse(data)
                    const delta = parsed.choices?.[0]?.delta || {}

                    // 处理普通内容
                    if (delta.content) {
                      newContent += delta.content
                      // 确保开始收到content且之前有reasoning，结束reasoning
                      endThinking(aiMessageId)
                    }

                    // 处理思考内容
                    if (delta.reasoning) {
                      // 如果是第一次收到思考内容，标记为开始思考
                      if (!isReasoningActiveRef.current) {
                        startMessageReasoning(aiMessageId)
                        isReasoningActiveRef.current = true
                      }
                      newReasoning += delta.reasoning
                    } else if (isReasoningActiveRef.current && !delta.reasoning && !delta.content) {
                      // 如果delta中没有reasoning也没有content，确保reasoning结束了
                      endMessageReasoning(aiMessageId)
                      isReasoningActiveRef.current = false
                    }
                  } catch (e) {
                    console.log('JSON解析失败:', e, '原始数据:', line)
                  }
                }
              }

              if (newContent) {
                updateMessageContent(aiMessageId, (prev) => prev + newContent)
              }
              if (newReasoning) {
                updateMessageReasoning(aiMessageId, (prev) => prev + newReasoning)
              }
            } catch (error) {
              console.log('流处理错误:', error)
              updateMessageStatus(aiMessageId, 'error')
              // 发生错误时结束思考计时
              endThinking(aiMessageId)
            }
          },
        ).catch((error) => {
          console.log('请求错误:', error)
          toast.error(error?.msg)
          updateMessageStatus(aiMessageId, 'error')
          endThinking(aiMessageId)
        })
      } finally {
        console.log('请求完成')
        updateDailyUsage()
        endThinking(aiMessageId)
      }
    },
  })

  async function updateDailyUsage() {
    const res = await fetchAidaily().catch((e) => {
      console.log(e)
    })
    if (res) {
      setDailyInfo(res)
    }
  }

  return {
    sendMessage,
    updateDailyUsage,
  }
}
