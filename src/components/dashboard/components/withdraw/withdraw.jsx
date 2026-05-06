import { useEffect, useState, useMemo, useCallback } from 'react'
import { ethers } from 'ethers'
import { Box, Typography, Stack, styled, Tooltip, Button } from '@mui/material'
import { useTranslation } from 'react-i18next'
import useLocalStorage from 'react-use-localstorage'
import { useNavigate } from 'react-router-dom'

import ConfirmDialog from './confirmDialog.jsx'

import CustomDrawer from '@/components/dashboard/components/deposit/CustomDrawer'
import NetworkSelectMobile from '@/components/dashboard/components/deposit/NetworkSelectMobile'
import './style.scss'
import Select from '@/components/dashboard/components/select'
import { nuvo } from '@/utils/nuvo'
import { useUserStore, formatToken } from '@/models/useUserStore'
import useTokenSelectOptions from '@/hooks/useTokenSelectOptions'
import { parseToken } from '@/utils/pair'
import { NudexStep, StepTitle, StepContent, Step } from '@/components/basc-components/NudexStep'
import NudexNoviceGuide from '@/components/basc-components/NudexNoviceGuide'
import useEventChannel from '@/hooks/useEventChannel'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import TokenLogo from '@/components/public/tokenLogo'
import { useLanguage } from '@/language'
import Icon from '@/components/public/icon'
import useChainInfo from '@/hooks/useChainInfo'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

const CustomErrorTypography = styled(Typography)({
  color: '#f44c62',
  fontWeight: 400,
  fontSize: 12,
  textAlign: 'left',
  width: '100%',
})

export default function Withdraw(props) {
  const { tabIdx, initialOption } = props
  const nudexUserInfo = useUserStore((state) => state.userInfo)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const dexAssets = useUserStore((state) => state.dexAssets)
  const depositList = useUserStore((state) => state.depositList)
  const [confirmDialogVisible, setConfirmDialogVisible] = useState(false)
  const [balance, setBalance] = useState(0)
  const [formData, setFormData] = useState({})
  const [step, setStep] = useState(1)
  const [run, setRun] = useState(false)
  const [guideTokenKey] = useLocalStorage('withDraw-token-guide')
  const [guideInscriptionKey] = useLocalStorage('withDraw-inscription-guide')
  const [isFirstGuide, setIsFirstGuide] = useState(false)
  const { on } = useEventChannel()
  const { t } = useTranslation()
  const { isMobile } = useEnvironmentDetection()
  const [showTokenDrawer, setShowTokenDrawer] = useState(false)
  const multiLanguage = useLanguage()
  const [showNetWorkDrawer, setShowNetWorkDrawer] = useState(false)
  const { getChainLogo } = useChainInfo()
  const navigate = useNavigate()
  const securityInfo = useUserStore((state) => state.securityInfo)
  const isOpen2Fa = useMemo(() => securityInfo?.gg_open || securityInfo?.sms_open, [securityInfo])

  const tokenSteps = [
    {
      target: '#select-token',
      title: t('public.selectToken'),
      content: t('withdraw.tokenStep1'),
      disableBeacon: true,
    },
    {
      target: '#select-address',
      title: t('withdraw.withdrawAddress'),
      content: t('withdraw.tokenStep2'),
    },
    {
      target: '#select-amount',
      title: t('withdraw.WithdrawAmount'),
      content: t('withdraw.tokenStep3'),
    },
  ]

  const inscriptionSteps = [
    {
      target: '#select-token',
      title: t('public.selectInscription'),
      content: t('withdraw.inscriptionStep1'),
      disableBeacon: true,
    },
    {
      target: '#select-address',
      title: t('withdraw.withdrawAddress'),
      content: t('withdraw.inscriptionStep2'),
    },
    {
      target: '#select-amount',
      title: t('withdraw.WithdrawAmount'),
      content: t('withdraw.inscriptionStep3'),
    },
  ]

  const tokenOptions = useTokenSelectOptions(formData.tokenType)

  const networkOptions = useMemo(() => {
    const options =
      formData.networks?.map((net) => ({
        id: net.chainId,
        value: net.chainName,
        coinType: net.coinType,
        withdrawFee: net.withdrawFee,
        withdrawMin: net.withdrawMin,
        tokenDecimal: net.tokenDecimal,
        url: getChainLogo(net.chainId),
      })) || []
    return options
  }, [formData, getChainLogo])

  useEffect(() => {
    if ((!guideTokenKey && tabIdx == 0) || (!guideInscriptionKey && tabIdx == 1)) {
      setIsFirstGuide(true)
    } else {
      setIsFirstGuide(false)
    }
  }, [tabIdx, guideTokenKey, guideInscriptionKey])

  useEffect(() => {
    if (isFirstGuide || run) {
      setStep(3)
      if (tokenOptions && tokenOptions.length > 0) {
        setFormData((prev) => ({
          ...prev,
          selectedWithdrawToken: tokenOptions[0].value,
          selectedWithdrawSymbol: tokenOptions[0].id,
        }))
        const filteredNetworks = depositList.filter(
          (token) => formatToken(token.tokenSymbol) === tokenOptions[0].value && token.chainName,
        )
        if (filteredNetworks && filteredNetworks.length > 0) {
          setFormData((prev) => ({
            ...prev,
            networks: filteredNetworks,
            network: filteredNetworks[0].chainId,
          }))
        }
      }
    }
  }, [isFirstGuide, tokenOptions, run, depositList])

  useEffect(() => {
    on('withdraw-guide', () => {
      setRun(true)
    })
  }, [on])

  const handleInputChange = (field) => (event) => {
    let value = event.target.value
    if (field === 'amount') {
      if (value[value.length - 1] === '。') {
        value = value.replace('。', '.')
      }
      const decimalPlaces = formData.tokenDecimal <= 6 ? formData.tokenDecimal : 6
      const regex = new RegExp(`^\\d*(\\.\\d{0,${decimalPlaces}})?$`)
      if (!regex.test(value)) {
        return
      }
    }
    setFormData((prev) => ({
      ...prev,
      [field]:
        field === 'amount' && value[value.length - 1] === '。' ? value.replace('。', '.') : value,
      addressCorrect: field === 'toAddress' ? !ethers.isAddress(value) : prev.addressCorrect,
    }))
  }

  const handleTokenChange = (item) => {
    setStep(2)
    const asset = dexAssets.find((asset) => asset.tokenSymbolOriginal === item.value)
    if (asset) {
      setBalance(asset.withdrawableAmount)
    } else {
      setBalance(0)
    }
    const filteredNetworks = depositList.filter(
      (token) => formatToken(token.tokenSymbol) === item.value && token.chainName,
    )
    setFormData((prev) => ({
      ...prev,
      selectedWithdrawToken: item.value,
      selectedWithdrawSymbol: item.id,
      networks: filteredNetworks,
      network: null,
      amount: '',
      withdrawFee: 0,
      withdrawMin: 0,
      tokenDecimal: parseToken(item.id).decimals,
    }))
  }

  const handleNetChange = (item) => {
    setStep(3)
    setFormData((prev) => ({
      ...prev,
      network: item.id,
      withdrawFee: item.withdrawFee,
      withdrawMin: item.withdrawMin,
      chainName: item.value,
      coinType: item.coinType,
      tokenDecimal: item.tokenDecimal,
    }))
  }
  const validateInputs = useCallback(() => {
    const { toAddress, amount, network, selectedWithdrawToken, withdrawMin } = formData
    if (!selectedWithdrawToken) {
      return false
    }
    if (!toAddress || formData.addressCorrect) {
      return false
    }
    if (!network) {
      return false
    }
    if (
      !amount ||
      parseFloat(amount) <= 0 ||
      nuvo.sub(nuvo.parseUnits(amount), withdrawMin) < 0 ||
      nuvo.sub(formData.amount, balance) > 0
    ) {
      return false
    }
    const selectedNetwork = formData.networks.find((net) => net.chainId === network)
    if (
      selectedNetwork &&
      parseFloat(amount) < parseFloat(nuvo.formatUnits(selectedNetwork.withdrawMin))
    ) {
      return false
    }
    // 最低提币判断
    if (
      nuvo.sub(formData.amount, balance) <= 0 &&
      formData.amount &&
      nuvo.sub(nuvo.parseUnits(formData.amount, formData.tokenDecimal), formData.withdrawMin) < 0 &&
      formData.selectedWithdrawToken
    ) {
      return false
    }
    return true
  }, [formData, balance])

  const withdrawMax = () => {
    setFormData((prev) => ({
      ...prev,
      amount: balance,
    }))
  }

  const confirmWithdraw = () => {
    setConfirmDialogVisible(true)
  }

  useEffect(() => {
    initDexAssets()
  }, [initDexAssets])

  const initializeFormData = useCallback(
    (option = null) => {
      const baseFormData = {
        toAddress: nudexUserInfo?.loginEthAddress || '',
        amount: '',
        network: null,
        coinType: '',
        selectedWithdrawToken: '',
        selectedWithdrawSymbol: '',
        addressCorrect: false,
        withdrawFee: 0,
        withdrawMin: 0,
        chainName: '',
        tokenDecimal: tabIdx === 0 ? 18 : 0,
        tokenType: tabIdx === 0 ? 'TOKEN' : 'INSCRIPTION',
      }

      if (option) {
        const formattedToken = formatToken(option.token)
        const getItemBalance = dexAssets.find((asset) => asset.tokenSymbol === formattedToken)
        setBalance(getItemBalance ? getItemBalance.amountCanUse : 0)
        const filteredNetworks = depositList.filter(
          (token) => formatToken(token.tokenSymbol) === formattedToken && token.chainName,
        )

        return {
          ...baseFormData,
          networks: filteredNetworks,
          selectedWithdrawToken: formattedToken,
          selectedWithdrawSymbol: option.token,
        }
      }

      return baseFormData
    },
    [nudexUserInfo?.loginEthAddress, tabIdx, dexAssets, depositList],
  )

  useEffect(() => {
    setFormData(initializeFormData())
    setStep(1)
  }, [initializeFormData, tabIdx])

  useEffect(() => {
    if (initialOption) {
      setFormData(initializeFormData(initialOption))
    }
  }, [initialOption, initializeFormData])

  const isWithDrawBtnDisabled = useMemo(() => {
    return !validateInputs()
  }, [validateInputs])

  const netWorkFee = useMemo(() => {
    return nuvo.formatUnits(formData.withdrawFee, formData.tokenDecimal)
  }, [formData])

  const recievedTokenAmount = useMemo(() => {
    const reAmount = nuvo.sub(
      formData.amount || 0,
      nuvo.formatUnits(formData.withdrawFee, formData.tokenDecimal),
    )
    return nuvo.lte(reAmount) ? 0 : reAmount
  }, [formData])

  return (
    <Box
      className="withDrawSelect"
      sx={{
        marginTop: 2,
      }}
    >
      {tabIdx == 0 ? (
        <NudexNoviceGuide
          steps={tokenSteps}
          run={run}
          setRun={setRun}
          storageKey="withDraw-token-guide"
        />
      ) : (
        <NudexNoviceGuide
          steps={inscriptionSteps}
          run={run}
          setRun={setRun}
          storageKey="withDraw-inscription-guide"
        />
      )}
      <ConfirmDialog
        confirmData={formData}
        netWorkFee={netWorkFee}
        recievedTokenAmount={recievedTokenAmount}
        visible={confirmDialogVisible}
        close={() => {
          setConfirmDialogVisible(false)
        }}
      />
      <NudexStep activeStep={step}>
        <Step>
          <StepTitle
            sx={{
              marginBottom: 2,
              fontSize: '16px',
            }}
          >
            {formData.tokenType === 'TOKEN'
              ? t('public.selectToken')
              : t('public.selectInscription')}
          </StepTitle>
          <StepContent id="select-token">
            <Select
              tokenType={tabIdx === 0 ? 'TOKEN' : 'INSCRIPTION'}
              selOptions={tokenOptions}
              onChange={handleTokenChange}
              defaultOption={formData.selectedWithdrawSymbol}
              placeholder={
                formData.tokenType === 'TOKEN'
                  ? t('public.selectToken')
                  : t('public.selectInscription')
              }
              isAll={false}
              handleClickSelect={
                isMobile
                  ? () => {
                      setShowTokenDrawer(true)
                    }
                  : null
              }
            />
            <Box
              sx={{
                display: isMobile ? 'block' : 'none',
              }}
            >
              <CustomDrawer
                title={t('public.selectToken')}
                anchor={'bottom'}
                showDrawer={showTokenDrawer}
                onClose={() => setShowTokenDrawer(false)}
              >
                <Box>
                  {tokenOptions.map((item, index) => (
                    <Stack
                      direction={'row'}
                      key={index}
                      spacing={1}
                      alignItems={'center'}
                      sx={{
                        height: '48px',
                        padding: '0 24px',
                        backgroundColor:
                          formData.selectedWithdrawSymbol == item.value ? '#1f1f1f' : '',
                      }}
                      onClick={() => {
                        handleTokenChange(item)
                        setShowTokenDrawer(false)
                      }}
                    >
                      {item.url ? (
                        <img className={`w-[26px] h-[26px] rounded-full`} src={item.url} />
                      ) : (
                        <Stack direction={'row'} alignItems={'center'}>
                          <TokenLogo
                            pairId={`NUDEX_${item.value}_0/${baseTokenOriginal}`}
                            type="small"
                          />
                        </Stack>
                      )}
                      <Typography
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          maxWidth: '60%',
                        }}
                      >
                        {multiLanguage(item.value)}
                      </Typography>
                      {formData.selectedWithdrawSymbol == item.value && (
                        <Box
                          sx={{
                            marginLeft: 'auto !important',
                          }}
                        >
                          <Icon name="Correct" width={16} height={16} color={'#B613E7'} />
                        </Box>
                      )}
                    </Stack>
                  ))}
                </Box>
              </CustomDrawer>
            </Box>
          </StepContent>
        </Step>
        <Step>
          <StepTitle
            sx={{
              marginBottom: 2,
              fontSize: '16px',
            }}
          >
            {t('withdraw.withdrawAddress')}
          </StepTitle>
          <StepContent id="select-address">
            <Typography
              fontSize={14}
              color="rgba(255,255,255,0.6)"
              sx={{
                marginBottom: '12px',
              }}
            >
              {t('withdraw.receiveAddress')}
            </Typography>
            <Box
              sx={{
                marginBottom: '20px',
                position: 'relative',
              }}
            >
              <input
                className="w-full h-[48px] border-none rounded-[8px] pl-[20px] pr-[75px] focus:outline-none"
                type="text"
                style={{ paddingRight: '20px', fontSize: isMobile ? '14px' : '16px' }}
                value={formData.toAddress}
                placeholder={t('withdraw.enterAddress')}
                onChange={handleInputChange('toAddress')}
              />
              {formData.addressCorrect && (
                <CustomErrorTypography>{t('withdraw.enterTip')}</CustomErrorTypography>
              )}
            </Box>
            <Typography
              fontSize={14}
              color="rgba(255,255,255,0.6)"
              sx={{
                marginBottom: '12px',
              }}
            >
              {t('public.network')}
            </Typography>
            <StepContent>
              <Select
                width={170}
                selOptions={networkOptions}
                defaultOption={formData.network}
                onChange={handleNetChange}
                placeholder={t('public.selectNetwork')}
                isAll={false}
                handleClickSelect={
                  isMobile
                    ? () => {
                        setShowNetWorkDrawer(true)
                      }
                    : null
                }
              />
              <Box
                sx={{
                  display: { xs: 'block', md: 'none' },
                }}
              >
                <NetworkSelectMobile
                  showDrawer={showNetWorkDrawer}
                  networkOptions={networkOptions}
                  selectedNetwork={formData.network}
                  onClose={() => setShowNetWorkDrawer(false)}
                  onChange={handleNetChange}
                />
              </Box>
            </StepContent>
          </StepContent>
        </Step>
        <Step>
          <StepTitle
            sx={{
              marginBottom: 2,
              fontSize: '16px',
              position: 'relative',
            }}
          >
            {t('withdraw.WithdrawAmount')}
            {step == 3 && !isOpen2Fa && (
              <Stack
                direction={'row'}
                alignItems={'center'}
                spacing={1}
                sx={{
                  position: 'absolute',
                  right: 0,
                  top: 0,
                }}
              >
                <Typography color="text.secondary" fontSize={{ xs: '14px', md: '16px' }}>
                  {t('withdraw.2faRequired')}
                </Typography>
                <Typography
                  color="#B613E7"
                  sx={{
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    navigate('/dashboard/security')
                  }}
                  fontSize={{ xs: '14px', md: '16px' }}
                >
                  {t('withdraw.enableNow')}
                </Typography>
              </Stack>
            )}
          </StepTitle>
          <StepContent id="select-amount">
            <Box
              sx={{
                position: 'relative',
              }}
            >
              <input
                className="w-full h-[48px] border-none rounded-[8px] pl-[20px] pr-[75px] focus:outline-none"
                type="number"
                value={formData.amount}
                placeholder={t('withdraw.minWithdraw', {
                  amount: nuvo.formatUnits(formData.withdrawMin, formData.tokenDecimal) || 0,
                })}
                onChange={handleInputChange('amount')}
                onWheel={(e) => e.target.blur()}
              />
              <Box
                onClick={withdrawMax}
                color={'#B613E7'}
                sx={{
                  position: 'absolute',
                  top: '12px',
                  right: '20px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  lineHeight: '20px',
                  fontWeight: '700',
                }}
              >
                {t('public.max')}
              </Box>
            </Box>
            {nuvo.sub(formData.amount, balance) > 0 && formData.selectedWithdrawToken && (
              <CustomErrorTypography>
                {formData.tokenType === 'TOKEN'
                  ? t('withdraw.cryptoInsufficient')
                  : t('withdraw.inscriptionInsufficient')}
              </CustomErrorTypography>
            )}
            {nuvo.sub(formData.amount, balance) <= 0 &&
              nuvo.gt(formData.amount) &&
              nuvo.sub(
                nuvo.parseUnits(formData.amount, formData.tokenDecimal),
                formData.withdrawMin,
              ) < 0 &&
              formData.selectedWithdrawToken && (
                <CustomErrorTypography>
                  {t('withdraw.minWithdrawTip', {
                    amount: nuvo.formatUnits(formData.withdrawMin, formData.tokenDecimal),
                    token: formData.selectedWithdrawToken,
                  })}
                </CustomErrorTypography>
              )}
            {formData.selectedWithdrawToken && (
              <Stack
                direction={'column'}
                alignItems={'start'}
                spacing={1}
                sx={{
                  width: '100%',
                  padding: '16px',
                  borderRadius: '8px',
                  background: '#404040',
                  marginTop: '20px',
                }}
              >
                <Stack
                  direction={'row'}
                  justifyContent={'space-between'}
                  spacing={'10px'}
                  sx={{
                    width: '100%',
                  }}
                >
                  <Typography color="rgba(255, 255, 255, 0.6)" fontSize={14} whiteSpace={'nowrap'}>
                    {t('withdraw.availableWithdraw')}
                  </Typography>
                  <Stack
                    direction={'row'}
                    spacing={1}
                    alignItems={'center'}
                    sx={{
                      flex: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        width: '100%',
                        whiteSpace: 'wrap',
                        wordBreak: 'break-all',
                        textAlign: 'right',
                      }}
                    >
                      <span className="text-[#B613E7]">{balance}</span>{' '}
                      {Number(formData.selectedWithdrawToken.length) > 12 ? (
                        <Tooltip placement="top" title={formData.selectedWithdrawToken}>
                          {formData.selectedWithdrawToken.slice(0, 8) + '...'}
                        </Tooltip>
                      ) : (
                        formData.selectedWithdrawToken
                      )}{' '}
                      {formData.tokenType === 'TOKEN' ? '' : t('public.tokens')}
                    </Typography>
                  </Stack>
                </Stack>
                <Stack
                  direction={'row'}
                  justifyContent={'space-between'}
                  spacing={'10px'}
                  sx={{
                    width: '100%',
                  }}
                >
                  <Typography color="rgba(255, 255, 255, 0.6)" fontSize={14} whiteSpace={'nowrap'}>
                    {t('withdraw.networkFee')}
                  </Typography>
                  <Stack
                    direction={'row'}
                    spacing={1}
                    alignItems={'center'}
                    sx={{
                      flex: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        width: '100%',
                        whiteSpace: 'wrap',
                        wordBreak: 'break-all',
                        textAlign: 'right',
                      }}
                    >
                      {netWorkFee}{' '}
                      {Number(formData.selectedWithdrawToken.length) > 12 ? (
                        <Tooltip placement="top" title={formData.selectedWithdrawToken}>
                          {formData.selectedWithdrawToken.slice(0, 8) + '...'}
                        </Tooltip>
                      ) : (
                        formData.selectedWithdrawToken
                      )}{' '}
                      {formData.tokenType === 'TOKEN' ? '' : t('public.tokens')}
                    </Typography>
                  </Stack>
                </Stack>
                <Stack
                  direction={'row'}
                  justifyContent={'space-between'}
                  spacing={'10px'}
                  sx={{
                    width: '100%',
                  }}
                >
                  <Typography color="rgba(255, 255, 255, 0.6)" fontSize={14} whiteSpace={'nowrap'}>
                    {t('withdraw.amountRecieved')}
                  </Typography>
                  <Stack
                    direction={'row'}
                    spacing={1}
                    alignItems={'center'}
                    sx={{
                      flex: 1,
                    }}
                  >
                    <Typography
                      sx={{
                        width: '100%',
                        whiteSpace: 'wrap',
                        wordBreak: 'break-all',
                        textAlign: 'right',
                      }}
                    >
                      {recievedTokenAmount}{' '}
                      {Number(formData.selectedWithdrawToken.length) > 12 ? (
                        <Tooltip placement="top" title={formData.selectedWithdrawToken}>
                          {formData.selectedWithdrawToken.slice(0, 8) + '...'}
                        </Tooltip>
                      ) : (
                        formData.selectedWithdrawToken
                      )}{' '}
                      {formData.tokenType === 'TOKEN' ? '' : t('public.tokens')}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            )}
            <div className="mt-5">
              <Button
                disabled={isWithDrawBtnDisabled}
                fullWidth
                size="large"
                variant="contained"
                onClick={confirmWithdraw}
              >
                {t('withdraw.confirmWithdraw')}
              </Button>
            </div>
          </StepContent>
        </Step>
      </NudexStep>
    </Box>
  )
}
