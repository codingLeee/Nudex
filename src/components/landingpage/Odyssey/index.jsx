import { useTranslation } from 'react-i18next'
import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

import './index.scss'
import Dialog from '@/components/public/dialog'
import Close from '@/assets/img/landingpage/close.svg'

export default function OdysseyDialog(props) {
  const { show, onClose } = props
  const { t } = useTranslation()

  const handleClose = () => {
    localStorage.showOdysseyDialog = '1'
    onClose()
  }
  return (
    <Dialog
      show={show}
      maskBlur={true}
      title={''}
      className="dialog-odyssey"
      onClose={handleClose}
      showClose={false}
    >
      <div className="content-box">
        <Close className="close" onClick={handleClose} />
        <Link to={'/galactic-competition'}>
          <div className="banner">
            <div className="title">{t('galactic:nudex-mainnet-competition')}</div>
            <div className="subtitle">{t('galactic:subtitle')}</div>
            {/* <div className="delay-tip">{t('odyssey:time-update')}</div> */}
          </div>
        </Link>
        <Link to={'/galactic-competition'} onClick={handleClose}>
          <Button className="btn" variant="contained" size="large">
            {t('odyssey:learn-more')}
          </Button>
        </Link>
      </div>
    </Dialog>
  )
}
