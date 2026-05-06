// import './index.scss'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import dayjs from 'dayjs'
// import cs from 'classnames'

import DiscordDialog from '@/components/referral/dialog/DiscordDialog.jsx'
import BindErrorDialog from '@/components/referral/dialog/BindErrorDialog.jsx'
import BoundDialog from '@/components/referral/dialog/BoundDialog.jsx'
import axiosApi from '@/utils/axios'
import useUserStore from '@/models/useUserStore'
import useToast from '@/hooks/useToast'

function BindReferral() {
  const { inviteCode } = useParams()
  const toast = useToast()
  const [discordDialogVisible, setDiscordDialogVisible] = useState(false)
  const [bindErrorDialogVisible, setBindErrorDialogVisible] = useState(0)
  const [boundDialogVisible, setBoundDialogVisible] = useState(false)
  const { t } = useTranslation()
  const referralInfo = useUserStore((state) => state.referralInfo)
  const navigate = useNavigate()
  const location = useLocation()
  const bindRelationship = async (code) => {
    const res = await axiosApi.referralApi({
      method: 'GET',
      url: '/api/invite/bindRelationship',
      params: {
        code,
      },
    })
    if (res.code === 200) {
      localStorage.ReferralCode = ''
      const res = await axiosApi.referralApi({
        method: 'GET',
        url: '/api/invite/getMyInvitation',
      })
      if (res.code === 200) {
        if (res.data.dcName) {
          setDiscordDialogVisible(true)
        }
      }
    } else if (res.code === 100102) {
      // setBindErrorDialogVisible(100102)
    } else if (res.code === 100103) {
      // setBindErrorDialogVisible(100103)
    } else if (res.code === 100104) {
      // setBoundDialogVisible(true)
    } else if (res.code === 10005) {
      // setBoundDialogVisible(true)
    } else if (inviteCode) {
      toast.error(t('referral:error.' + res.code))
    }
  }
  const hasRequested = useRef(false)

  useEffect(() => {
    const time = localStorage.ReferralCodeTime
    if (Number(time) > 0) {
      const isExpired = !dayjs(Number(time)).isAfter(dayjs().subtract(7, 'day'))
      if (isExpired) {
        localStorage.removeItem('ReferralCode')
        localStorage.removeItem('ReferralCodeTime')
      }
    }
    const code = inviteCode || localStorage.ReferralCode
    if (code && !hasRequested.current) {
      if (referralInfo) {
        bindRelationship(code)
        hasRequested.current = true
      }
      if (inviteCode) {
        navigate(location.pathname.split('/').slice(0, -1).join('/'), { replace: true })
      }
    }
  }, [referralInfo])

  useEffect(() => {
    console.log('inviteCode', inviteCode)
    if (inviteCode) {
      localStorage.ReferralCode = inviteCode
      localStorage.ReferralCodeTime = Date.now()
    }
  }, [inviteCode])
  return (
    <div>
      <DiscordDialog
        visible={discordDialogVisible}
        close={() => {
          setDiscordDialogVisible(false)
        }}
      />
      <BindErrorDialog
        visible={bindErrorDialogVisible}
        close={() => {
          setBindErrorDialogVisible(0)
        }}
      />
      <BoundDialog
        visible={boundDialogVisible}
        close={() => {
          setBoundDialogVisible(false)
        }}
      />
    </div>
  )
}
export default BindReferral
