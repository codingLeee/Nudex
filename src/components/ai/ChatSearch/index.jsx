import { Stack, Button, Box } from '@mui/material'
import { useState, useEffect, useMemo } from 'react'
import './style.scss'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import { useTranslation } from 'react-i18next'

import useIsLogin from '@/hooks/nudex/useIslogin'
import useAiChatStream from '@/hooks/useAiChatStream'
import useChartStore from '@/models/useChartStore.js'
import { fetchAiModels } from '@/apis'
import useToast from '@/hooks/useToast'
import { nuvoLogin } from '@/utils/nuvo'
import Send from '@/assets/img/ai/send.png'
import Star from '@/assets/img/ai/star.png'
import LoadingGif from '@/assets/img/ai/loading.gif'

export default function ChatSearch() {
  const [question, setQuestion] = useState('')
  const [allModels, setAllModels] = useState([])
  const [open, setOpen] = useState(false)
  const { sendMessage } = useAiChatStream()
  const { messages, dailyInfo, currentModel, setCurrentModel } = useChartStore()
  const toast = useToast()
  const isLogin = useIsLogin()
  const { t } = useTranslation()

  const getModels = async () => {
    const res = await fetchAiModels().catch((error) => {
      toast.error(error?.msg)
    })
    if (res) {
      setAllModels(res.data || [])
    }
  }

  const models = useMemo(() => {
    if (!isLogin) {
      // 未登录，全部展示，但是不能用
      return allModels
    } else {
      return allModels.filter((item) => item.available) || []
    }
  }, [allModels, isLogin])

  useEffect(() => {
    if (models?.length) {
      setCurrentModel(models[0])
    }
  }, [models])

  const hasPending = useMemo(() => {
    return messages.some((msg) => msg.status === 'connecting' || msg.status === 'generating')
  }, [messages])

  useEffect(() => {
    // 查询model
    getModels()
  }, [])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleSubmit = async (e) => {
    if (!isLogin) return nuvoLogin()
    if (hasPending) return
    if (!question.trim()) return
    const { daily_usage, daily_quota } = dailyInfo
    if (daily_usage >= daily_quota) {
      toast.error(t('ai:exceeded'))
      return
    }
    e.preventDefault()
    sendMessage({
      userInput: question,
      modelId: currentModel.id,
    })
    setQuestion('')
  }

  const handleTextAreaResize = (target) => {
    target.style.height = 'auto'
    const maxHeight = 160
    const newHeight = Math.min(target.scrollHeight, maxHeight)
    target.style.height = newHeight + 'px'
  }

  useEffect(() => {
    const textarea = document.getElementById('auto-resize-textarea')
    textarea.addEventListener('input', () => handleTextAreaResize(textarea))
    return () => {
      document.body.removeEventListener('input', handleTextAreaResize(textarea))
    }
  }, [])

  return (
    <Stack
      direction="column"
      spacing={2}
      alignItems={'center'}
      sx={{
        minHeight: 90,
        background: '#2C2232',
        padding: 2,
        borderRadius: 5,
      }}
    >
      <Stack
        direction="row"
        spacing={2}
        sx={{
          width: '100%',
        }}
      >
        {/* <img src="/img/ai/link.svg" alt="" height={20} /> */}
        <textarea
          style={{
            width: '100%',
            minHeight: '20px',
            maxHeight: '80px',
            lineHeight: '20px',
            resize: 'none',
            overflowY: 'auto',
            boxSizing: 'border-box',
            border: 'none',
            background: 'transparent',
            outline: 'none',
            flexGrow: 1,
          }}
          rows="1"
          id="auto-resize-textarea"
          placeholder={t('ai:askme')}
          onKeyDown={handleKeyDown}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </Stack>

      <Stack
        direction="row"
        justifyContent={'end'}
        sx={{
          width: '100%',
        }}
      >
        {/* <Stack direction="row" spacing={2}>
          <Stack
            direction="row"
            spacing={1}
            alignItems={'center'}
            className={`gradient-common gradient-deep-border ${searchType === 1 ? 'active' : ''}`}
            onClick={() => setSearchType(1)}
          >
            <img src="/img/ai/deep.svg" alt="" />
            <Typography sx={{ whiteSpace: 'nowrap' }} fontSize={12}>
              Deep Thought
            </Typography>
          </Stack>
          <Stack
            direction="row"
            spacing={1}
            alignItems={'center'}
            className={`gradient-common gradient-online-border ${searchType === 2 ? 'active' : ''}`}
            onClick={() => setSearchType(2)}
          >
            <img src="/img/ai/globel.svg" alt="" />
            <Typography sx={{ whiteSpace: 'nowrap' }} fontSize={12}>
              Online Search
            </Typography>
          </Stack>
        </Stack> */}
        <Stack direction="row" spacing={2}>
          <Box
            sx={{
              position: 'relative',
            }}
          >
            <Button
              variant="outlined"
              onClick={() => setOpen(!open)}
              startIcon={<img src={Star} alt="" height={20} />}
              endIcon={open ? <KeyboardArrowDownIcon /> : <KeyboardArrowUpIcon />}
              sx={{
                color: '#fff',
                borderColor: '564e5b',
                fontSize: 12,
                borderRadius: 20,
                background: '#2C2232',
                zIndex: 3,
                width: 'fit-content',
              }}
            >
              {currentModel.name}
            </Button>
            <Stack
              direction={'column'}
              alignItems={'center'}
              sx={{
                position: 'absolute',
                left: 0,
                bottom: 0,
                zIndex: 1,
                minWidth: 'fit-content',
                width: '100%',
                background: '#0A0A10',
                border: '1px solid #564e5b',
                borderRadius: '20px',
                fontSize: 12,
                paddingBottom: '36px',
                display: open ? 'block' : 'none',
              }}
            >
              {models.map((item) => (
                <Box
                  key={item.id}
                  onClick={() => {
                    setCurrentModel(item)
                    setOpen(false)
                  }}
                  sx={{
                    height: 36,
                    lineHeight: '36px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    width: '100%',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.name}
                </Box>
              ))}
            </Stack>
          </Box>

          <Button
            variant="outlined"
            disabled={hasPending}
            endIcon={!hasPending && <img src={Send} alt="" height={16} />}
            onClick={handleSubmit}
            sx={{
              color: '#fff',
              fontSize: 12,
              borderRadius: 20,
              width: 100,
              background: 'linear-gradient(119.43deg, #C56F76 2.9%, #AB1FD0 100%)',
              '&:hover': {
                opacity: 0.8,
              },
              '&.Mui-disabled': {
                opacity: '.6',
                color: '#fff',
              },
            }}
          >
            {!hasPending ? t('ai:send') : <img src={LoadingGif} alt="" width={50} />}
          </Button>
        </Stack>
      </Stack>
    </Stack>
  )
}
