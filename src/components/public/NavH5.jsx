import Accordion from '@mui/material/Accordion'
import AccordionSummary from '@mui/material/AccordionSummary'
import AccordionDetails from '@mui/material/AccordionDetails'
import { Stack, Typography, Collapse, IconButton, styled, Box } from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useTranslation } from 'react-i18next'
import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

import Icon from '@/components/public/icon'
import useNavMenu from '@/hooks/useNavMenu'
import './menu.scss'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useNotificationStore from '@/models/useNotificationStore'

const ExpandMore = styled((props) => {
  const { expand, ...other } = props
  return <IconButton {...other} />
})(({ theme }) => ({
  marginLeft: 'auto',
  paddingRight: 0,
  paddingLeft: 0,
  transition: theme.transitions.create('transform', {
    duration: theme.transitions.duration.shortest,
  }),
  variants: [
    {
      props: ({ expand }) => !expand,
      style: {
        transform: 'rotate(0deg)',
        transformOrigin: 'center center',
      },
    },
    {
      props: ({ expand }) => !!expand,
      style: {
        transform: 'rotate(180deg)',
        transformOrigin: 'center center',
      },
    },
  ],
}))
function ListMenu(props) {
  const [showChild, setShowChild] = useState(false)
  const { itemMenu, setShowOrCloseMenu } = props
  const navigate = useNavigate()
  const handleExpandClick = () => {
    setShowChild(!showChild)
    // setSelectChild(i)
  }
  const goToPage = (path) => {
    if (!path) return
    setShowOrCloseMenu(false)
    if (path.includes('http')) {
      window.location.href = path
    } else {
      navigate(path)
    }
  }

  return (
    <Stack>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent={'space-between'}
        spacing={1}
        sx={{
          height: '21px',
        }}
      >
        <Stack
          direction={'row'}
          alignItems={'center'}
          spacing={1}
          onClick={() => {
            if (itemMenu.children) {
              handleExpandClick()
            }
          }}
          sx={{
            flex: 1,
          }}
        >
          {itemMenu.icon && <Icon name={itemMenu.icon} height={16} width={16} />}
          <Typography
            variant="body1"
            sx={{
              cursor: 'pointer',
            }}
          >
            {itemMenu.display}
          </Typography>
        </Stack>
        {itemMenu.children && (
          <ExpandMore
            expand={showChild}
            onClick={() => {
              handleExpandClick()
            }}
            aria-expanded={showChild}
            aria-label="show more"
          >
            <ExpandMoreIcon />
          </ExpandMore>
        )}
      </Stack>
      <Collapse
        sx={{
          width: '100%',
          height: 'auto',
          visibility: 'visible',
        }}
        in={showChild}
        timeout="auto"
      >
        {itemMenu.children &&
          showChild &&
          itemMenu.children.map((q) => (
            <Stack
              key={q.key}
              sx={{
                width: '100%',
                height: '44px',
                gap: 1,
                paddingLeft: 2,
              }}
              direction={'row'}
              justifyContent={'flex-start'}
              alignItems={'center'}
              onClick={() => {
                goToPage(q.path)
              }}
            >
              <Icon name={q.icon} height={16} width={16} />
              <Typography
                variant="body1"
                fontSize={14}
                sx={{
                  cursor: 'pointer',
                }}
              >
                {q.display}
              </Typography>
            </Stack>
          ))}
      </Collapse>
    </Stack>
  )
}
function NavH5(props) {
  const { deviceSizeTypes, isMobile } = useEnvironmentDetection()
  const { setShowOrCloseMenu } = props
  const { i18n, t } = useTranslation()
  const navigate = useNavigate()

  const { competition, market, trade, promotions, more, languages, ai, notification } = useNavMenu()
  const getImageSrc = () => {
    const lang = i18n.language
    const langMap = {
      'zh-CN': 'cn',
      'zh-TW': 'tw',
      'pt-BR': 'pt',
      'es-ES': 'es',
      'tr-TR': 'tr',
    }
    const langCode = langMap[lang] || 'en'
    return `/img/galactic-competition/nav-${langCode}.svg`
  }
  const navList = useMemo(() => {
    const navListArray =
      deviceSizeTypes.midle && !isMobile
        ? [more, languages, ai]
        : [competition, market, trade, promotions, more, notification, languages, ai]
    return navListArray
  }, [
    deviceSizeTypes.midle,
    isMobile,
    more,
    languages,
    market,
    trade,
    promotions,
    ai,
    notification,
  ])

  const goToPage = (path) => {
    if (!path) return
    setShowOrCloseMenu(false)
    if (path.includes('http')) {
      window.location.href = path
    } else {
      navigate(path)
    }
  }

  const announcementList = useNotificationStore((state) => state.announcementList)
  const transactionList = useNotificationStore((state) => state.transactionList)
  const loginList = useNotificationStore((state) => state.loginList)
  const hasUnread =
    loginList.some((e) => e.IsRead === false) ||
    transactionList.some((e) => e.IsRead === false) ||
    announcementList.some((e) => e.IsRead === false)

  return (
    <div>
      {navList.map((item) =>
        item.show ? (
          <Accordion
            key={item.key}
            disableGutters
            square
            sx={{
              backgroundColor: 'black',
              backgroundImage: 'none',
            }}
            className="accordion"
          >
            <AccordionSummary
              expandIcon={item.children ? <ExpandMoreIcon /> : null}
              aria-controls="panel1-content"
              id={item.key}
              onClick={() => {
                goToPage(item.path)
              }}
            >
              {item.key === 'menu.competition' ? (
                <div className="nav-odyssey-box">
                  {window.location.pathname.indexOf(item.path) >= 0 && (
                    <>
                      <img
                        className="bg1"
                        src="/img/trading-competition/mobile-prize-pool/nav-bg-top.svg"
                        alt="bg"
                      />
                      <img
                        className="bg2"
                        src="/img/trading-competition/mobile-prize-pool/nav-bg-bottom.svg"
                        alt="bg"
                      />
                    </>
                  )}
                  <div className="nav-trading-odyssey">
                    <img src={getImageSrc()} alt="bg" />
                  </div>
                  {item.disabled && (
                    <Typography
                      component="span"
                      sx={{
                        display: 'inline-flex',
                        background: '#262626',
                        padding: '2px 4px',
                        borderRadius: '4px',
                        fontWeight: 400,
                        color: '#909090 !important',
                        fontSize: '10px !important',
                      }}
                    >
                      {t('trade.coming')}
                    </Typography>
                  )}
                </div>
              ) : (
                <Typography
                  component="span"
                  fontSize={16}
                  sx={{
                    color: item.disabled ? '#909090' : undefined,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    width: '100%',
                  }}
                >
                  {item.display}
                  {item.disabled && (
                    <Typography
                      component="span"
                      sx={{
                        display: 'inline-flex',
                        background: '#262626',
                        padding: '2px 4px',
                        borderRadius: '4px',
                        fontWeight: 400,
                        color: '#909090 !important',
                        fontSize: '10px !important',
                      }}
                    >
                      {t('trade.coming')}
                    </Typography>
                  )}

                  {item.key === 'menu.notification' && hasUnread && (
                    <Box
                      style={{
                        marginLeft: 'auto',
                        width: '6px',
                        height: '6px',
                        marginRight: '6px',
                        backgroundColor: '#F44C62',
                        borderRadius: '50%',
                      }}
                    ></Box>
                  )}
                </Typography>
              )}
            </AccordionSummary>
            {item.children &&
              item.children.map((list) => {
                if (!list.show) return
                return (
                  <AccordionDetails
                    key={list.key}
                    onClick={() => {
                      if (list.lang) {
                        i18n.changeLanguage(list.lang)
                        setShowOrCloseMenu(false)
                      }
                      if (!list.children) {
                        goToPage(list.path)
                      }
                    }}
                    sx={{
                      paddingLeft: '32px',
                      paddingBottom: '11px',
                      paddingTop: '11px',
                    }}
                  >
                    <ListMenu itemMenu={list} setShowOrCloseMenu={setShowOrCloseMenu}></ListMenu>
                  </AccordionDetails>
                )
              })}
          </Accordion>
        ) : null,
      )}
    </div>
  )
}
export default NavH5
