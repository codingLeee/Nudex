import { useEffect, useState } from 'react'

function getWindowSize() {
  const { innerWidth: width, innerHeight: height } = window
  return {
    width,
    height,
  }
}
function useEnvironmentDetection() {
  const [isMobile, setIsMobile] = useState(false)
  const [size, setSize] = useState(getWindowSize())
  const [deviceSizeTypes, setDeviceSizeTypes] = useState({
    large: false,
    midle: false,
    paid: false,
    mobile: false,
  })
  useEffect(() => {
    const checkEnvironment = () => {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera
      if (
        /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent) ||
        size.width < 744
      ) {
        setIsMobile(true)
      } else {
        setIsMobile(false)
      }
      setSize(getWindowSize())
    }
    checkEnvironment()

    // 监听窗口大小变化
    window.addEventListener('resize', checkEnvironment)

    return () => window.removeEventListener('resize', checkEnvironment)
  }, [])

  useEffect(() => {
    setDeviceSizeTypes({
      large: size.width >= 1280,
      midle: size.width < 1280 && size.width >= 1024,
      paid: size.width < 1024 && size.width >= 744,
      mobile: size.width < 744,
    })
  }, [size])

  return {
    isMobile,
    size,
    deviceSizeTypes,
  }
}

export default useEnvironmentDetection
