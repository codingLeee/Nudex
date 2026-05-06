import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initState = {
  messages: [],
  currentMessageId: '',
  userInfo: {},
  dailyInfo: {
    daily_quota: 0,
    daily_usage: 0,
  },
  currentModel: {},
}

export const useChartStore = create(
  persist(
    (set, get) => ({
      ...initState,
      setCurrentModel: (currentModel) => set({ currentModel }),
      setUserInfo: (userInfo) => set({ userInfo }),
      setCurrentMessageId: (currentMessageId) => set({ currentMessageId }),
      setDailyInfo: (dailyInfo) =>
        set({
          dailyInfo: {
            daily_quota: dailyInfo.daily_quota, // 配额限制
            daily_usage: dailyInfo.daily_usage, // 当日已用配额
          },
        }),

      // 添加消息时初始化状态
      addMessage: (message) => {
        // 如果是用户消息，直接使用原始内容
        if (message.role === 'user') {
          set((state) => ({ messages: [...state.messages, message] }))
        } else {
          // 如果是AI消息，添加元数据
          const newMessage = {
            ...message,
            id: Date.now().toString(),
            timestamp: Date.now(),
            status: 'connecting', //  默认连接中 'connecting' | 'generating' | 'done' | 'error'
          }
          set((state) => ({ messages: [...state.messages, newMessage] }))
          return newMessage.id
        }
      },

      // 更新消息状态
      updateMessageStatus: (id, status) => {
        set((state) => ({
          messages: state.messages.map((msg) => (msg.id === id ? { ...msg, status } : msg)),
        }))
      },

      // 更新消息内容
      updateMessageContent: (id, updater) => {
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === id
              ? {
                  ...msg,
                  content: updater(msg.content),
                }
              : msg,
          ),
        }))
      },

      // 重新生成时重置状态和内容
      regenerateMessage: (id) => {
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === id
              ? {
                  ...msg,
                  content: '',
                  status: 'connecting',
                }
              : msg,
          ),
        }))
      },

      // 更新think内容
      updateMessageReasoning: (id, updater) => {
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === id
              ? {
                  ...msg,
                  reasoning: updater(msg.reasoning || ''),
                }
              : msg,
          ),
        }))
      },

      // 开始think
      startMessageReasoning: (id) => {
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg.id === id
              ? {
                  ...msg,
                  isReasoning: true,
                  reasoningStartTime: Date.now(),
                }
              : msg,
          ),
        }))
      },

      // 结束think
      endMessageReasoning: (id) => {
        set((state) => ({
          messages: state.messages.map((msg) => {
            if (msg.id !== id) return msg

            const reasoningTime = msg.reasoningStartTime ? Date.now() - msg.reasoningStartTime : 0

            return {
              ...msg,
              isReasoning: false,
              reasoningTime,
              reasoningStartTime: undefined,
            }
          }),
        }))
      },

      // 更新消息的 like/dislike 状态
      updateMessageFeedback: (id, feedback) => {
        set((state) => ({
          messages: state.messages.map((msg) => {
            if (msg.id !== id) return msg

            const newFeedback = {
              like: feedback === 'like' ? !msg.like : false,
              dislike: feedback === 'dislike' ? !msg.dislike : false,
            }

            return {
              ...msg,
              ...newFeedback,
            }
          }),
        }))
      },

      resetMessages: () =>
        set({
          messages: [],
        }),

      reset: () =>
        set({
          ...initState,
        }),
    }),
    {
      name: 'useChartStore',
    },
  ),
)

export default useChartStore
