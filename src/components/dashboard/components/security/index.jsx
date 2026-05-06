import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Box, Typography, Stack, Grid2 as Grid, styled, Button } from '@mui/material'

import Title from '../title'

import Switch from '@/components/public/switch'
import '@/assets/country/country-code.json'
import '@/assets/country/css/flag-icons.min.css'
import './style.scss'
import axiosApi from '@/utils/axios'
import EmailDialog from '@/components/dashboard/components/security/EmailDialog'
import PhoneDialog from '@/components/dashboard/components/security/PhoneDialog'
import WalletDialog from '@/components/dashboard/components/security/WalletDialog'
import AntiCodeDialog from '@/components/dashboard/components/security/AntiCodeDialog'
import CancelTwoFaDialog from '@/components/dashboard/components/security/CancelTwoFaDialog'
import Google2FADialog from '@/components/dashboard/components/security/Google2FADialog'
import ForgetPasswordDialog from '@/components/dashboard/components/security/ForgetPasswordDialog'
import Sms2FADialog from '@/components/dashboard/components/security/Sms2FADialog'
import LogsList from '@/components/dashboard/components/security/LogsList'
import useIsLogin from '@/hooks/nudex/useIslogin'
import NudexLoading from '@/components/basc-components/NudexLoading'
import { useUserStore } from '@/models/useUserStore'
import useToast from '@/hooks/useToast'

const CustomGrid = styled(Grid)(({ theme }) => ({
  marginTop: '12px',
  width: '100%',
  marginLeft: 0,
  [theme.breakpoints.up('md')]: {
    marginTop: '24px',
  },
}))

const GridItem = ({
  title,
  description,
  showCurInfo,
  curInfo,
  showSwitch = false,
  switchValue,
  switchOnchang,
  onclickBtn,
  btnText,
  loading = false,
}) => {
  return (
    <Grid
      size={{ xs: 12, sm: 6, md: 4 }}
      sx={{
        borderRadius: '12px',
        background: '#1f1f1f',
        padding: { xs: '24px 16px', md: '36px 32px' },
        marginBottom: { xs: 2, md: 0 },
      }}
    >
      <Stack direction={'column'} alignItems={'center'} spacing={{ xs: 2, md: 3 }}>
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'space-between'}
          sx={{
            width: '100%',
          }}
        >
          <Typography fontSize={{ xs: 16, md: 20 }} fontWeight={400} lineHeight={1}>
            {title}
          </Typography>
          {showSwitch && (
            <Switch
              className={switchValue ? 'checked' : ''}
              checked={switchValue}
              onChange={switchOnchang}
            />
          )}
        </Stack>
        <Typography
          fontSize={{ xs: 12, md: 16 }}
          fontWeight={400}
          lineHeight={1.5}
          color="rgba(255, 255, 255, 0.6)"
        >
          {description}
        </Typography>
        {showCurInfo && (
          <Typography
            fontSize={{ xs: 12, md: 16 }}
            fontWeight={400}
            lineHeight={1.5}
            sx={{
              width: '100%',
            }}
          >
            {curInfo}
          </Typography>
        )}
        {btnText && (
          <Button
            sx={{ width: { xs: '100%', md: 120 } }}
            variant="outlined"
            size="large"
            onClick={onclickBtn}
          >
            {btnText}
          </Button>
        )}
        <NudexLoading loading={loading} />
      </Stack>
    </Grid>
  )
}

export default function Security() {
  const { t } = useTranslation()
  const toast = useToast()
  const initSecurityInfo = useUserStore((state) => state.initSecurityInfo)
  const securityInfo = useUserStore((state) => state.securityInfo)
  const securityLevel = useUserStore((state) => state.securityLevel)

  const isLogin = useIsLogin()

  const [emailDialogVisible, setEmailDialogVisible] = useState(false)
  const [phoneDialogVisible, setPhoneDialogVisible] = useState(false)
  const [walletDialogVisible, setWalletDialogVisible] = useState(false)
  const [antiCodeDialogVisible, setAntiCodeDialogVisible] = useState(false)
  const [cancelTwoFaDialogVisible, setCancelTwoFaDialogVisible] = useState(false)
  const [google2FADialogVisible, setGoogle2FADialogVisible] = useState(false)
  const [forgetPasswordDialogVisible, setForgetPasswordDialogVisible] = useState(false)
  const [sms2FADialogVisible, setSms2FADialogVisible] = useState(false)
  const [antiLoading, setAntiLoading] = useState(false)
  const [passwordLoading, setPasswordLoading] = useState(false)
  const [ipLoading, setIpLoading] = useState(false)

  const [securityForm, setSecurityForm] = useState({
    emailToggle: false,
    authToggle: false,
    smsToggle: false,
    pwdToggle: false,
    antiCodeToggle: false,
    ipvToggle: false,
    emailDialog: false,
    phoneDialog: false,
    antiCodeDialog: false,
    passwordDialog: false,
    authDialog: false,
    cancelAuthDialog: false,
  })

  useEffect(() => {
    if (isLogin) {
      setSecurityForm((prev) => ({
        ...prev,
        pwdToggle: securityInfo.wallet_pwd_open,
        antiCodeToggle: securityInfo.anti_code_open,
        smsToggle: securityInfo.sms_open,
        emailToggle: securityInfo.email_code_open,
        authToggle: securityInfo.gg_open,
        ipvToggle: securityInfo.new_ip_verify,
      }))
    }
  }, [isLogin, securityInfo])

  const authDo = async () => {
    if (securityInfo?.gg_open) {
      setCancelTwoFaDialogVisible(true)
    } else {
      setGoogle2FADialogVisible(true)
    }
  }

  const handleToggleChange = (field, status) => async () => {
    const urlList = {
      pwdToggle: '/api/v1/oauth2/settings/set_wallet_open',
      antiCodeToggle: '/api/v1/oauth2/settings/set_anti_open',
      ipvToggle: '/api/v1/oauth2/settings/set_new_ip_verify',
    }
    try {
      if (field === 'antiCodeToggle') {
        setAntiLoading(true)
      } else if (field === 'pwdToggle') {
        setPasswordLoading(true)
      } else if (field === 'ipvToggle') {
        setIpLoading(true)
      }

      const url = urlList[field]
      const open_status = status ? 0 : 1
      const res = await axiosApi.nuvoApi.post(url, {
        open_status,
      })
      if (res.code === 200) {
        toast.success(t('toast.success'), { title: t('toast.tips') })

        setSecurityForm((prev) => ({
          ...prev,
          [field]: !status,
        }))
      } else {
        toast.error(res.msg)
      }
    } catch (e) {
      console.log('--error--', e)
    }

    if (field === 'antiCodeToggle') {
      setAntiLoading(false)
    } else if (field === 'pwdToggle') {
      setPasswordLoading(false)
    } else if (field === 'ipvToggle') {
      setIpLoading(false)
    }
  }

  const smsChange = (d) => {
    if (d) {
      if (securityInfo?.mobile) {
        setSms2FADialogVisible(true)
      } else {
        setPhoneDialogVisible(true)
      }
    } else {
      setCancelTwoFaDialogVisible(true)
    }
  }

  return (
    <>
      <Box>
        <Stack
          direction={'row'}
          alignItems={'center'}
          justifyContent={'center'}
          spacing={2.5}
          sx={{
            width: '100%',
            padding: { xs: '20px 0 0 0', md: '40px 0' },
          }}
        >
          <Typography
            fontWeight={400}
            fontSize={{ xs: 20, md: 28 }}
            color="rgba(255, 255, 255, 0.6)"
          >
            {t('security.currentSafety')}
          </Typography>
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'center'}
            sx={{
              borderRadius: { xs: '6px', md: '8px' },
              padding: { xs: '2px 6px', md: '4px 12px' },
              backgroundColor:
                securityLevel === 'Low'
                  ? '#F44C62'
                  : securityLevel === 'Medium'
                    ? '#FFCE4B'
                    : '#14C78B',
            }}
          >
            <Typography
              fontWeight={700}
              color={{ xs: '#000', md: '#fff' }}
              fontSize={{ xs: 20, md: 28 }}
            >
              {securityLevel === 'Low'
                ? t('security.low')
                : securityLevel === 'Medium'
                  ? t('security.medium')
                  : t('security.high')}
            </Typography>
          </Stack>
        </Stack>
        <Title title={t('security.basicInfo')} />
        <CustomGrid container spacing={{ xs: 0, md: 3 }}>
          <GridItem
            title={t('security.email')}
            description={t('security.emailText')}
            showCurInfo={true}
            curInfo={securityInfo?.email}
            onclickBtn={() => {
              if (securityInfo?.gg_open || securityInfo?.sms_open) {
                setEmailDialogVisible(true)
              } else {
                toast.error(t('toast.open2fa'))
              }
            }}
            btnText={securityInfo?.email ? t('security.edit') : t('security.add')}
          />
        </CustomGrid>
        <Title title={t('security.twoFaTitle')} />
        <Typography fontWeight={400} fontSize={{ xs: 12, md: 16 }} color="rgba(255, 255, 255, 0.6)">
          {t('security.twoFaText')}
        </Typography>
        <CustomGrid container spacing={{ xs: 0, md: 3 }}>
          {/* google 两步验证 */}
          <GridItem
            title={t('security.authenticatorApp')}
            description={t('security.2faText')}
            showCurInfo={securityInfo?.gg_open}
            curInfo={t('security.googleAuthenticator')}
            showSwitch
            switchValue={securityForm.authToggle}
            switchOnchang={authDo}
          />
          {/* SMS */}
          <GridItem
            title={t('security.sms')}
            description={t('security.2faText1')}
            showCurInfo={true}
            curInfo={securityInfo?.mobile}
            showSwitch
            switchValue={securityForm.smsToggle}
            switchOnchang={smsChange}
            onclickBtn={() => setPhoneDialogVisible(true)}
            btnText={securityInfo?.mobile ? t('security.edit') : t('security.add')}
          />
        </CustomGrid>

        <Title title={t('security.advancedSecurity')} />

        <CustomGrid container spacing={{ xs: 0, md: 3 }}>
          {/* 钱包密码 */}
          <GridItem
            title={t('security.walletPassword')}
            description={t('security.walletText')}
            showCurInfo={false}
            showSwitch
            switchValue={securityForm.pwdToggle}
            switchOnchang={handleToggleChange('pwdToggle', securityForm.pwdToggle)}
            onclickBtn={() => setWalletDialogVisible(true)}
            btnText={securityInfo?.has_wallet_pwd ? t('security.edit') : t('security.add')}
            loading={passwordLoading}
          />
          {/* 反钓鱼验证码 */}
          <GridItem
            title={t('security.antiPhishing')}
            description={t('security.antiPhishingText')}
            showCurInfo={false}
            showSwitch
            switchValue={securityForm.antiCodeToggle}
            switchOnchang={handleToggleChange('antiCodeToggle', securityForm.antiCodeToggle)}
            onclickBtn={() => setAntiCodeDialogVisible(true)}
            btnText={securityInfo?.anti_code ? t('security.edit') : t('security.add')}
          />
          {/* ip 地址变化重登陆 */}
          <GridItem
            title={t('security.ipAddressVerify')}
            description={t('security.ipAddressVerifyText')}
            showCurInfo={false}
            showSwitch
            switchValue={securityForm.ipvToggle}
            switchOnchang={handleToggleChange('ipvToggle', securityForm.ipvToggle)}
            loading={ipLoading}
          />
        </CustomGrid>

        <LogsList />

        <EmailDialog
          securityInfo={securityInfo}
          visible={emailDialogVisible}
          close={() => {
            setEmailDialogVisible(false)
            initSecurityInfo()
          }}
        />

        <PhoneDialog
          securityInfo={securityInfo}
          visible={phoneDialogVisible}
          close={() => {
            setPhoneDialogVisible(false)
            initSecurityInfo()
          }}
        />

        <WalletDialog
          securityInfo={securityInfo}
          openForget={() => {
            setForgetPasswordDialogVisible(true)
          }}
          visible={walletDialogVisible}
          close={() => {
            setWalletDialogVisible(false)
            initSecurityInfo()
          }}
        />

        <AntiCodeDialog
          securityInfo={securityInfo}
          visible={antiCodeDialogVisible}
          close={() => {
            setAntiCodeDialogVisible(false)
            initSecurityInfo()
          }}
        />

        <CancelTwoFaDialog
          securityInfo={securityInfo}
          visible={cancelTwoFaDialogVisible}
          close={() => {
            setCancelTwoFaDialogVisible(false)
            initSecurityInfo()
          }}
        />

        <Google2FADialog
          visible={google2FADialogVisible}
          close={() => {
            setGoogle2FADialogVisible(false)
            initSecurityInfo()
          }}
        />

        <ForgetPasswordDialog
          securityInfo={securityInfo}
          visible={forgetPasswordDialogVisible}
          close={() => {
            setForgetPasswordDialogVisible(false)
            setWalletDialogVisible(false)
            initSecurityInfo()
          }}
        />
        <Sms2FADialog
          securityInfo={securityInfo}
          visible={sms2FADialogVisible}
          close={() => {
            setSms2FADialogVisible(false)
            initSecurityInfo()
          }}
        />
      </Box>
    </>
  )
}
