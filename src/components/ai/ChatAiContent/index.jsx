import { useState } from 'react'
import { Stack, Box, Typography, Button, Divider } from '@mui/material'
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt'
import ThumbDownOffAltIcon from '@mui/icons-material/ThumbDownOffAlt'
import CachedIcon from '@mui/icons-material/Cached'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import CopyToClipboard from 'react-copy-to-clipboard'
import rehypeHighlight from 'rehype-highlight'
import { useTranslation } from 'react-i18next'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'

import Head from '@/assets/img/ai/head.png'
import Think from '@/assets/img/ai/think.png'
import useChartStore from '@/models/useChartStore.js'
import useAiChatStream from '@/hooks/useAiChatStream'
import useToast from '@/hooks/useToast'
import 'github-markdown-css'
import 'highlight.js/styles/github-dark.css'
import './style.scss'

const ChatContent = () => {
  const { messages, updateMessageFeedback } = useChartStore()
  const { sendMessage } = useAiChatStream()
  const toast = useToast()
  const { t } = useTranslation()
  const [openThink, setOpenThink] = useState(true)

  return (
    <Box className="markdown-container">
      {messages.map((message, index) => (
        <Box
          key={index}
          sx={{
            marginBottom: message.role === 'user' ? 2 : 8,
          }}
        >
          {/* <Box>{message.status}</Box> */}
          {message.role === 'user' ? (
            <Stack
              direction={'row'}
              alignItems="center"
              spacing={2}
              sx={{
                width: '100%',
                overflow: 'hidden',
              }}
            >
              <img
                src={Head}
                className="rounded-[50%] w-10"
                style={{
                  alignSelf: 'center',
                }}
              />
              <Typography
                fontSize={16}
                color="rgba(255,255,255,0.7)"
                sx={{
                  flex: 1,
                  py: 1,
                  lineHeight: 1.5,
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word',
                  background: {
                    xs: 'linear-gradient(268.01deg, rgba(62, 45, 67, 0.8) 0.48%, rgba(20, 17, 21, 0.8) 99.47%)',
                    md: 'transparent',
                  },
                  padding: { xs: 2, md: 0 },
                  borderRadius: { xs: '10px', md: 0 },
                }}
              >
                {message.content}
              </Typography>
            </Stack>
          ) : (
            <>
              {message.reasoning && (
                <Box>
                  <Button
                    variant="outlined"
                    startIcon={<img src={Think} height={16} />}
                    endIcon={openThink ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                    onClick={() => setOpenThink(!openThink)}
                    sx={{
                      color: '#fff',
                      borderColor: '#564e5b',
                      fontSize: 14,
                      borderRadius: 20,
                      background: 'rgba(0,0,0,0.3)',
                    }}
                  >
                    {message.isReasoning
                      ? t('ai:deepThinking')
                      : t('ai:deepSeconds', { time: Math.round(message.reasoningTime / 1000) })}
                  </Button>
                  {openThink && (
                    <Box
                      sx={{
                        background: 'rgba(0,0,0,0.3)',
                        paddingX: 2,
                        paddingY: 1,
                        borderRadius: 3,
                        color: 'rgba(255,255,255,0.7)',
                        marginTop: 2,
                      }}
                    >
                      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                        {message.reasoning}
                      </ReactMarkdown>
                    </Box>
                  )}
                </Box>
              )}
              {message.content && (
                <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                  {message.content}
                </ReactMarkdown>
              )}
            </>
          )}
          {message.role === 'assistant' && message.status == 'done' && (
            <Stack direction={'row'} justifyContent={'space-between'} alignItems={'center'}>
              <Button
                variant="outlined"
                sx={{
                  color: '#fff',
                  borderColor: '564e5b',
                  fontSize: 12,
                  borderRadius: 20,
                  background: '#222227',
                  zIndex: 3,
                }}
              >
                <ThumbUpOffAltIcon
                  onClick={() => updateMessageFeedback(message.id, 'like')}
                  fontSize="medium"
                  sx={{
                    color: message.like ? '#DF02DF' : '#fff',
                  }}
                />
                <Divider
                  orientation="vertical"
                  variant="middle"
                  flexItem
                  sx={{
                    mx: 1,
                    height: 20,
                    alignSelf: 'center',
                  }}
                />
                <ThumbDownOffAltIcon
                  fontSize="medium"
                  onClick={() => updateMessageFeedback(message.id, 'dislike')}
                  sx={{
                    color: message.dislike ? '#DF02DF' : '#fff',
                  }}
                />
                <Divider
                  orientation="vertical"
                  variant="middle"
                  flexItem
                  sx={{
                    mx: 1,
                    height: 20,
                    alignSelf: 'center',
                  }}
                />
                <CopyToClipboard
                  onCopy={() => {
                    toast.success(t('toast.copySuccess'))
                  }}
                  text={message.content}
                >
                  <ContentCopyIcon
                    fontSize="medium"
                    sx={{
                      fontSize: 18,
                    }}
                  />
                </CopyToClipboard>
              </Button>
              <Button
                variant="outlined"
                startIcon={<CachedIcon />}
                onClick={() =>
                  sendMessage({
                    userInput: '',
                    regenerateId: message.id,
                    modelId: message.modelId,
                  })
                }
                sx={{
                  color: '#fff',
                  borderColor: '#564e5b',
                  fontSize: 14,
                  borderRadius: 20,
                  background: '#222227',
                  zIndex: 3,
                }}
              >
                {t('ai:regenerate')}
              </Button>
            </Stack>
          )}
        </Box>
      ))}
    </Box>
  )
}

export default ChatContent
