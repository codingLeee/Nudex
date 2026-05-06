import React, { useMemo, useState } from 'react'
import cs from 'classnames'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Tooltip, Box, Typography } from '@mui/material'

import ItemList from './ItemList'

import Icon from '@/components/public/icon'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useNavMenu from '@/hooks/useNavMenu'

export default function LevelOneNavList() {
  const { i18n, t } = useTranslation()
  const [isHovered, setIsHovered] = useState(false)
  const [activeMenu, setActiveMenu] = useState('')
  const [open, setOpen] = useState(false)
  const { deviceSizeTypes } = useEnvironmentDetection()
  const { market, trade, promotions, competition, more, ai } = useNavMenu()

  const navList = useMemo(() => {
    if (deviceSizeTypes.large) {
      return [market, trade, promotions, competition, more, ai]
    }
    if (deviceSizeTypes.midle) {
      return [market, trade, promotions]
    }

    if (deviceSizeTypes.paid) {
      return []
    }
  }, [
    deviceSizeTypes.large,
    deviceSizeTypes.midle,
    deviceSizeTypes.paid,
    market,
    trade,
    promotions,
    competition,
    more,
    ai,
  ])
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

  const [select, setSelect] = useState(0)

  if (!navList?.length) return
  return (
    <>
      {navList.map((item) =>
        item.show ? (
          <React.Fragment key={item.key}>
            {!item.children ? (
              <Link
                to={item.path}
                key={item.key}
                target={item.path.includes('http') ? '_blank' : ''}
                className={item.disabled ? 'pointer-events-none' : ''}
              >
                {item.key === 'menu.competition' ? (
                  <div
                    className="nav-odyssey-box"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                  >
                    {(isHovered || window.location.pathname.indexOf(item.path) >= 0) && (
                      <>
                        <img className="bg1" src="/img/nav-bg-top.svg" alt="bg" />
                        <img className="bg2" src="/img/nav-bg-bottom.svg" alt="bg" />
                      </>
                    )}
                    <div className="nav-trading-odyssey">
                      <img src={getImageSrc()} alt="bg" height={44} />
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
                  <li className="text-center justify-center">
                    <span
                      style={{
                        PointerEvent: 'none',
                        display: 'flex',
                        gap: '4px',
                        alignItems: 'center',
                        color: item.disabled ? '#909090' : undefined,
                      }}
                      className={cs(
                        item.path && window.location.pathname.indexOf(item.path) >= 0 ? 'on' : '',
                      )}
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
                    </span>
                  </li>
                )}
              </Link>
            ) : (
              <>
                <Tooltip
                  placement="bottom"
                  slotProps={{
                    popper: {
                      sx: {
                        '& .MuiTooltip-tooltip': {
                          padding: '8px 0',
                          background: '#1F1F1F',
                          borderTopRightRadius: select ? 0 : '5px',
                          borderBottomRightRadius: select ? 0 : '5px',
                          boxShadow: 'none',
                        },
                      },
                      modifiers: [
                        {
                          name: 'offset',
                          options: {
                            offset: [0, -20],
                          },
                        },
                      ],
                    },
                  }}
                  open={open && activeMenu === item.key}
                  onOpen={() => {
                    setOpen(true)
                    setActiveMenu(item.key)
                  }}
                  onClose={() => {
                    setActiveMenu('')
                  }}
                  title={
                    <>
                      {item.children?.map((child, idx) => {
                        if (!child.show) return
                        return (
                          <Box key={child.key}>
                            <ItemList
                              index={idx}
                              child={child}
                              setActiveMenu={setActiveMenu}
                              select={select}
                              activeMenu={activeMenu}
                              setSelect={setSelect}
                            ></ItemList>
                          </Box>
                        )
                      })}
                    </>
                  }
                >
                  <li
                    className={`text-center justify-center cursor-pointer gap-[6px] ${activeMenu === item.key ? 'nav-active-li' : ''}`}
                  >
                    <Icon
                      name="ArrowDown"
                      width="18"
                      height="18"
                      className={`${open && activeMenu == item.key ? '-rotate-180' : ''}`}
                    />
                    <span style={{ PointerEvent: 'none' }}>{item.display}</span>
                  </li>
                </Tooltip>
              </>
            )}
          </React.Fragment>
        ) : null,
      )}
    </>
  )
}
