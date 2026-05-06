import { useRef, useEffect, useCallback } from 'react'
import videojs from 'video.js'
import 'video.js/dist/video-js.css'
import './index.scss'

const VideoJS = (props) => {
  const videoRef = useRef(null)
  const playerRef = useRef(null)
  const { options, onReady, mute } = props
  const playTimestamp = useRef(0)

  const togglePlayStatus = useCallback(() => {
    const player = playerRef.current
    if (player) {
      if (player.paused()) {
        setTimeout(() => {
          player.play()
          playTimestamp.current = Date.now()
        }, 100)
        window.NuGA('landing_video_play_click')
      } else {
        player.pause()
        window.NuGA('landing_video_pause_click', {
          duration: Math.floor((Date.now() - playTimestamp.current) / 1000),
          unit: 's',
        })
      }
    }
  }, [playTimestamp])

  useEffect(() => {
    if (!playerRef.current) {
      const videoElement = document.createElement('video-js')
      videoElement.classList.add('vjs-default-skin')
      videoRef.current.appendChild(videoElement)

      const player = (playerRef.current = videojs(videoElement, options, () => {
        onReady && onReady(player)
      }))

      const playPauseButton = document.createElement('div')
      playPauseButton.className = 'vjs-custom-play-pause'
      playPauseButton.style.cursor = 'pointer'
      playPauseButton.innerHTML = '▶'
      videoElement.appendChild(playPauseButton)

      playPauseButton.addEventListener('click', (event) => {
        console.log('Play/Pause button clicked')
        event.stopPropagation()
        togglePlayStatus()
      })

      player.on('play', () => {
        playPauseButton.innerHTML = '❙ ❙'
      })

      player.on('pause', () => {
        playPauseButton.innerHTML = '▶'
      })

      videoElement.addEventListener('mouseover', () => {
        playPauseButton.style.display = 'block'
      })
      videoElement.addEventListener('mouseout', () => {
        playPauseButton.style.display = 'none'
      })
    }
  }, [options, onReady, togglePlayStatus])

  useEffect(() => {
    const player = playerRef.current
    return () => {
      if (player && !player.isDisposed()) {
        player.dispose()
        playerRef.current = null
      }
    }
  }, [playerRef])

  useEffect(() => {
    playerRef?.current?.muted(mute)
  }, [mute, playerRef])

  return (
    <div data-vjs-player>
      <div
        ref={videoRef}
        onTouchStart={(e) => {
          // 移动端需要touch事件触发播放暂停
          e.stopPropagation()
          togglePlayStatus()
        }}
      />
    </div>
  )
}
export default VideoJS
