import './index.scss'
import { useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import cs from 'classnames'

import ShareDialog from '../dialog/ShareDialog.jsx'

import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useUserStore from '@/models/useUserStore'
import { nuvoLogin } from '@/utils/nuvo'

const LoyaltyButton = () => {
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const [isLoaded, setIsLoaded] = useState(false)
  const [shareDialogVisible, setShareDialogVisible] = useState(false)
  const videoRef = useRef(null)
  const handleLoadedData = () => {
    setIsLoaded(true)
  }

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play()
    }
  }

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
    }
  }
  const share = () => {
    if (referralInfo) {
      window.NuGA('Loyalty_Share_Click')
      setShareDialogVisible(true)
    } else {
      nuvoLogin()
    }
  }

  return (
    <>
      <div
        className={cs('board-button', { 'board-button-mobile': isMobile })}
        onClick={share}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {isMobile ? (
          <img
            src="/img/mobile/loyalty/button.svg"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              zIndex: 0,
              display: 'block',
            }}
          />
        ) : (
          <video
            ref={videoRef}
            loop
            muted
            playsInline
            disablePictureInPicture
            onLoadedData={handleLoadedData}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              zIndex: 0,
              display: 'block',
              // display: isLoaded ? 'block' : 'none',
            }}
          >
            <source src="/img/loyalty/button_unselected.mp4" type="video/mp4" />
          </video>
        )}
        <span style={{ position: 'relative', zIndex: 1 }}>
          {referralInfo ? t('odyssey:win-share') : t('odyssey:trading-join-now')}
        </span>
      </div>
      <ShareDialog
        visible={shareDialogVisible}
        close={() => {
          setShareDialogVisible(false)
        }}
      />
    </>
  )
}

export default LoyaltyButton
