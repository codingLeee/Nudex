import { IconButton, Menu, MenuItem, Typography } from '@mui/material'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import BotDetailDialog from '@/components/trade/components/grid/BotDetailDialog'
import SuspendBotDialog from '@/components/trade/components/grid/SuspendBotDialog'
import TerminateBotDialog from '@/components/trade/components/grid/TerminateBotDialog'
import TpSlDialog from '@/components/trade/components/grid/TpSlDialog'
import StartConditionDialog from '@/components/trade/components/grid/StartConditionDialog'
import TerminationConditionDialog from '@/components/trade/components/grid/TerminationConditionDialog'

export default function GridBotAction({ botId, status }) {
  const { t } = useTranslation('grid')

  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)
  const [openSuspend, setOpenSuspend] = useState(false)
  const [openTerminate, setOpenTerminate] = useState(false)
  const [openDetail, setOpenDetail] = useState(false)
  const [openTpSl, setOpenTpSl] = useState(false)
  const [openStartCondition, setOpenStartCondition] = useState(false)
  const [openTerminationCondition, setOpenTerminationCondition] = useState(false)
  const isRunning = status === 'running'

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <>
      <IconButton onClick={handleClick}>
        <MoreHorizIcon color={open ? 'primary' : 'inherit'} />
      </IconButton>
      <Menu open={open} onClose={handleClose} anchorEl={anchorEl}>
        <MenuItem
          onClick={() => {
            handleClose()
            setOpenDetail(true)
          }}
        >
          <Typography variant="body1">{t('grid:action.details')}</Typography>
        </MenuItem>
        {isRunning && [
          <MenuItem
            key="terminate"
            onClick={() => {
              handleClose()
              setOpenTerminate(true)
            }}
          >
            <Typography variant="body1">{t('grid:action.terminate')}</Typography>
          </MenuItem>,
          <MenuItem
            key="tpsl"
            onClick={() => {
              handleClose()
              setOpenTpSl(true)
            }}
          >
            <Typography variant="body1">{t('grid:action.tpSl')}</Typography>
          </MenuItem>,
          <MenuItem
            key="startCondition"
            onClick={() => {
              handleClose()
              setOpenStartCondition(true)
            }}
          >
            <Typography variant="body1">{t('grid:action.startCondition')}</Typography>
          </MenuItem>,
          <MenuItem
            key="terminationCondition"
            onClick={() => {
              handleClose()
              setOpenTerminationCondition(true)
            }}
          >
            <Typography variant="body1">{t('grid:action.terminationCondition')}</Typography>
          </MenuItem>,
        ]}
      </Menu>

      <BotDetailDialog
        botId={botId}
        status={status}
        open={openDetail}
        onClose={() => setOpenDetail(false)}
      />
      <SuspendBotDialog botId={botId} open={openSuspend} onClose={() => setOpenSuspend(false)} />
      <TerminateBotDialog
        botId={botId}
        open={openTerminate}
        onClose={() => setOpenTerminate(false)}
      />
      <TpSlDialog botId={botId} open={openTpSl} onClose={() => setOpenTpSl(false)} />
      <StartConditionDialog
        botId={botId}
        open={openStartCondition}
        onClose={() => setOpenStartCondition(false)}
      />
      <TerminationConditionDialog
        botId={botId}
        open={openTerminationCondition}
        onClose={() => setOpenTerminationCondition(false)}
      />
    </>
  )
}
