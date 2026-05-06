import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Box, Typography } from '@mui/material'

export default function Partnership() {
  const imgRef = useRef(null)
  const [isPaused, setIsPaused] = useState(false)
  const [containerWidth, setContainerWidth] = useState(0)
  const [imgWidth, setImgWidth] = useState(0)
  const containerRef = useRef(null)
  const { t } = useTranslation()

  useEffect(() => {
    const updateSizes = () => {
      if (!imgRef.current || !containerRef.current) return
      setContainerWidth(containerRef.current.offsetWidth)
      setImgWidth(imgRef.current.offsetWidth)
    }
    updateSizes()
    window.addEventListener('resize', updateSizes)
    return () => window.removeEventListener('resize', updateSizes)
  }, [containerWidth, imgWidth, isPaused])

  // 计算x最大位移量（确保图片不超出边界）
  const maxX = containerWidth - imgWidth

  // 计算y位移量，使其始终维持6°角
  const angle = -8 // 角度
  const angle2 = 5 //第二张图的角度
  const radian = (angle * Math.PI) / 180 // 角度转换为弧度
  const radian2 = (angle2 * Math.PI) / 180 // 角度转换为弧度
  const maxY = maxX * Math.tan(radian) // y的最大移动距离
  const maxY2 = maxX * Math.tan(radian2)
  const offset1 = (containerWidth / 2) * Math.tan(radian)
  const offset2 = (containerWidth / 2) * Math.tan(radian2)

  return (
    <motion.div
      initial={{ opacity: 0, y: 200 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="w-full"
    >
      <Box className="sm:h-[200px] md:h-[250px] relative" ref={containerRef}>
        <Typography
          fontSize={{ xs: 24, md: 32, lg: 44 }}
          fontWeight={700}
          textAlign={'center'}
          sx={{
            marginTop: { xs: 0, md: 20 },
            marginBottom: { xs: 5, md: 10 },
          }}
        >
          {t('home.exhibit.partnership')}
        </Typography>
        <motion.img
          ref={imgRef}
          initial={{
            x: '-50%',
            y: 0,
            rotateZ: angle,
          }}
          animate={{
            x: [-containerWidth / 2, maxX], // 水平方向
            y: [-offset1, maxY], // Y 根据 X 计算
            rotateZ: angle, // 角度保持不变
            transformOrigin: 'left',
          }}
          transition={{ duration: 16, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
          onHoverStart={() => setIsPaused(true)} // 悬停时暂停
          onHoverEnd={() => setIsPaused(false)} // 移出时恢复
          style={{ transformOrigin: 'center' }}
          className="h-[40px] sm:h-[60px] md:h-[120px] absolute img-class left-1/2 -translate-x-1/2 md:mt-12"
          src="/img/landingpage/partnership/partner2.png"
          alt=""
        />
        <motion.img
          initial={{
            x: '-50%',
            y: 0,
            rotateZ: angle2,
          }}
          animate={{
            x: [maxX, -containerWidth / 2], // 水平方向
            y: [maxY2, -offset2], // Y 根据 X 计算
            rotateZ: angle2, // 角度保持不变
            transformOrigin: 'left',
          }}
          transition={{ duration: 16, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
          onHoverStart={() => setIsPaused(true)} // 悬停时暂停
          onHoverEnd={() => setIsPaused(false)} // 移出时恢复
          style={{ transformOrigin: 'center' }}
          className="h-[40px] sm:h-[60px] md:h-[120px] absolute img-class left-1/2 -translate-x-1/2"
          src="/img/landingpage/partnership/partner1.png"
          alt=""
        />
      </Box>
    </motion.div>
  )
}
