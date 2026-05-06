import { useEffect, useState } from 'react'

import { useUserStore } from '@/models/useUserStore'

const useIsLogin = () => {
  const userInfo = useUserStore((state) => state.userInfo)
  const [isLogin, setIsLogin] = useState()

  useEffect(() => {
    setIsLogin(!!userInfo?.loginEthAddress)
  }, [userInfo])

  return isLogin
}

export default useIsLogin
