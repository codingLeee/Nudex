import { useState, useEffect } from 'react'

import SectionTop from '@/components/loyalty/SectionTop'
import NuStarsPrizes from '@/components/loyalty/NuStarsPrizes'
import LoyaltyLevels from '@/components/loyalty/LoyaltyLevels'
import EarnNuStars from '@/components/loyalty/EarnNuStars'
import FAQ from '@/components/loyalty/FAQ'
import NuVault from '@/components/loyalty/NuVault'
import axiosApi from '@/utils/axios'
import useIsLogin from '@/hooks/nudex/useIslogin'

import './index.scss'

const LoyaltyPage = () => {
  const isLogin = useIsLogin()
  const [totalNuStars, setTotalNuStars] = useState(0)
  const [activeNuStars, setActiveNuStars] = useState(0)
  const getTotalAvailableScore = async () => {
    const { data: res } = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/score/getTotalAvailableScore',
      params: {
        isReferral: false,
      },
    })
    if (res.code === 200) {
      setTotalNuStars(Number(res.data.total) || 0)
      setActiveNuStars(Number(res.data.available) || 0)
    }
  }

  useEffect(() => {
    if (isLogin) {
      getTotalAvailableScore()
    }
  }, [isLogin])

  useEffect(() => {
    let time = Date.now()
    window.NuGA('PageView_Loyalty')
    const timer = setTimeout(() => {
      window.NuGA('PageStay_Loyalty')
    }, 5000)

    let send50 = false
    let send100 = false

    const scrollHandler = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = window.scrollY
      const scrollPercentage = (scrolled / scrollHeight) * 100
      if (send50 === false && scrollPercentage >= 50) {
        window.NuGA('ScrollDepth_0.5_Loyalty')
        send50 = true
      }
      if (send100 === false && scrollPercentage >= 100) {
        window.NuGA('ScrollDepth_1_Loyalty')
        send100 = true
      }
    }

    window.addEventListener('scroll', scrollHandler)

    return () => {
      const sum = Date.now() - time
      if (sum > 2000) {
        window.NuGA('PageStay_Duration_Loyalty', {
          stayTime: sum,
        })
      }
      clearTimeout(timer)
      window.removeEventListener('scroll', scrollHandler)
    }
  }, [])

  return (
    <div id="loyalty-page">
      <SectionTop totalNuStars={totalNuStars} activeNuStars={activeNuStars} />
      <NuStarsPrizes />
      <LoyaltyLevels totalNuStars={totalNuStars} />
      <NuVault />
      <EarnNuStars />
      <FAQ />
    </div>
  )
}

export default LoyaltyPage
