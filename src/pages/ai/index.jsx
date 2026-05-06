import { useEffect, useRef, useMemo } from 'react'
import { Box, Container, Stack, Typography, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'

import ChatSearch from '@/components/ai/ChatSearch'
import ChatAiContent from '@/components/ai/ChatAiContent'
import ChatWelcome from '@/components/ai/ChatWelcome'
import useIsLogin from '@/hooks/nudex/useIslogin'
import { fetchAiUserInfo } from '@/apis'
import useToast from '@/hooks/useToast'
import { useLogout } from '@/hooks/useLogout'
import useChartStore from '@/models/useChartStore.js'
import useAiChatStream from '@/hooks/useAiChatStream'
import BgMobile from '@/assets/img/ai/bg-mobile.png'
import Bg from '@/assets/img/ai/bg.png'
import Power from '@/assets/img/ai/power.png'

const PowerBy = () => {
  const { t } = useTranslation()
  return (
    <Stack
      direction={'row'}
      spacing={1}
      alignItems={'center'}
      sx={{
        border: '1px solid rgba(255,255,255,0.3)',
        paddingX: 2,
        borderRadius: 20,
        height: 45,
        width: 'fit-content',
      }}
    >
      <Typography>{t('ai:power')}</Typography>
      <img src={Power} height={16} />
    </Stack>
  )
}

export default function AiPage() {
  const isLogin = useIsLogin()
  const toast = useToast()
  const { logout } = useLogout()
  const { setUserInfo, messages, dailyInfo, updateMessageStatus, currentMessageId, currentModel } =
    useChartStore()
  const { updateDailyUsage, sendMessage } = useAiChatStream()
  const { t } = useTranslation()
  const messagesEndRef = useRef(null)

  const isWelcome = useMemo(() => messages.length === 0, [messages])
  const getAiUserInfo = async () => {
    const res = await fetchAiUserInfo().catch((error) => {
      toast.error(error?.msg)
    })
    if (res) {
      setUserInfo(res)
    }
  }

  const recoverInterruptedMessages = () => {
    messages.forEach((msg) => {
      if (['generating', 'connecting'].includes(msg.status)) {
        updateMessageStatus(msg.id, 'done')
      }
    })
  }

  // 处理页面刷新或路由跳转时把中断回复设置为done状态
  useEffect(() => {
    window.addEventListener('beforeunload', recoverInterruptedMessages)

    return () => {
      recoverInterruptedMessages()
      window.removeEventListener('beforeunload', recoverInterruptedMessages)
    }
  }, [])

  useEffect(() => {
    if (isLogin) {
      getAiUserInfo()
      // 查询配额信息
      updateDailyUsage()
    }
  }, [isLogin])

  // 每次 messages 更新时滚动到底部
  useEffect(() => {
    if (messages.length === 0) return
    const lastMessage = messages[messages.length - 1]
    if (lastMessage.id === currentMessageId) {
      messagesEndRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
      })
    }
  }, [messages])

  const question = useMemo(() => {
    const questions = [t('ai:question1'), t('ai:question2'), t('ai:question3')]
    return questions[Math.floor(Math.random() * questions.length)]
  }, [t])

  return (
    <>
      <Stack
        direction={'column'}
        sx={{
          width: '100%',
          height: 'calc(100vh - 64px)',
          background: {
            xs: `url(${BgMobile}) no-repeat center center`,
            md: `url(${Bg}) no-repeat center center`,
          },
          backgroundSize: '100% 100% !important',
        }}
      >
        {isWelcome ? (
          <Container
            maxWidth="md"
            sx={{
              flex: 1,
              position: 'relative',
              flexShrink: 0,
              overflowY: { xs: 'auto', md: 'hidden' },
            }}
          >
            <Stack
              direction="row"
              alignItems={'center'}
              justifyContent={'center'}
              sx={{
                display: { xs: '', md: 'none' },
                marginTop: 3,
              }}
            >
              <PowerBy />
            </Stack>

            <Stack
              direction="row"
              alignItems={'center'}
              justifyContent={'center'}
              sx={{
                height: { xs: 'fit-content', md: '100%' },
                marginTop: { xs: 3, md: 0 },
              }}
            >
              <ChatWelcome />
            </Stack>
          </Container>
        ) : (
          <Container
            maxWidth="md"
            sx={{
              flex: 1,
              overflowY: 'auto',
              py: 2,
              position: 'relative',
            }}
          >
            <ChatAiContent />
            <Box ref={messagesEndRef}></Box>
          </Container>
        )}
        <Box
          sx={{
            position: 'static',
            background: 'transparent',
            padding: { xs: 1, md: 2 },
            paddingX: { xs: 0, md: 2 },
          }}
        >
          <Container maxWidth="md">
            {isWelcome && (
              <Button
                variant="outlined"
                color="secondary"
                size="middle"
                sx={{
                  borderRadius: 20,
                  marginBottom: 2,
                }}
                onClick={() => {
                  sendMessage({
                    userInput: question,
                    modelId: currentModel.id,
                  })
                }}
              >
                {question}
              </Button>
            )}
            <ChatSearch />
            {!isWelcome && (
              <Typography
                color="rgba(255,255,255,0.6)"
                sx={{
                  paddingTop: { xs: 1, md: 2 },
                }}
              >
                {t('ai:limit')}
                <Typography
                  component="span"
                  color="#fff"
                  sx={{
                    marginLeft: 1,
                  }}
                >
                  {' '}
                  {dailyInfo.daily_quota}
                </Typography>
              </Typography>
            )}
          </Container>
        </Box>
        <Box
          sx={{
            position: 'fixed',
            bottom: 20,
            left: 20,
            display: { xs: 'none', lg: 'block' },
          }}
        >
          <PowerBy />
        </Box>
      </Stack>
    </>
  )
}
