import { useCallback, useEffect, useState, useMemo } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { useTranslation } from 'react-i18next'
import useLocalStorage from 'react-use-localstorage'
import { Box, Typography, Stack, CircularProgress } from '@mui/material'

import EnableToken from './enableToken'
import CustomDrawer from './CustomDrawer'
import NetworkSelectMobile from './NetworkSelectMobile'

import NudexCopy from '@/components/basc-components/NudexCopy'
import Select from '@/components/dashboard/components/select'
import { formatAddress } from '@/utils/commonUtil'
import formatPrecisionUI from '@/utils/formatPrecisionUI'
import './style.scss'
import { useUserStore, formatToken } from '@/models/useUserStore'
import { fetchDepositAddress } from '@/apis'
import useTokenSelectOptions from '@/hooks/useTokenSelectOptions'
import { NudexStep, StepTitle, StepContent, Step } from '@/components/basc-components/NudexStep'
import NudexNoviceGuide from '@/components/basc-components/NudexNoviceGuide'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'
import useChainInfo from '@/hooks/useChainInfo'
import TokenLogo from '@/components/public/tokenLogo'
import { useLanguage } from '@/language'
import Icon from '@/components/public/icon'
import NudexTips from '@/components/basc-components/NudexTips'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

export default function TokenDeposit(props) {
  const { initialToken, changeRun, run, inDialog } = props
  const allDepositList = useUserStore((state) => state.depositList)
  const depositList = useMemo(() => allDepositList.filter((item) => item.canDep), [allDepositList])
  const [toAddress, setToAddress] = useState('')
  const [tokenAddress, setTokenAddress] = useState('')
  const [networks, setNetworks] = useState([])
  const [addressQrCode, setAddressQrCode] = useState('')
  const [minAmount, setMinAmount] = useState('')
  const [selectedDepositToken, setSelectedDepositToken] = useState(null)
  const [selectedNetwork, setSelectedNetwork] = useState(null)
  const [step, setStep] = useState(1)
  const tokenOptions = useTokenSelectOptions()
  const [guideKey] = useLocalStorage('cryptoDeposit-guide')
  const [isFirstGuide, setIsFirstGuide] = useState(false)
  const { isMobile } = useEnvironmentDetection()
  const [showTokenDrawer, setShowTokenDrawer] = useState(false)
  const [showNetWorkDrawer, setShowNetWorkDrawer] = useState(false)
  const [loadingAddress, setLoadingAddress] = useState(false)
  const multiLanguage = useLanguage()
  const { getExplorer, getChainLogo } = useChainInfo()

  const { t } = useTranslation()

  const steps = [
    {
      target: '#select-token',
      title: t('public.selectToken'),
      content: t('deposit.guideSelectToken'),
      disableBeacon: true,
    },
    {
      target: '#select-network',
      title: t('public.selectNetwork'),
      content: t('deposit.guideSelectNet'),
    },
    {
      target: '#deposit-address',
      title: t('deposit.depositAddress'),
      content: t('deposit.guideQr'),
    },
    {
      target: '#enable-token',
      title: t('deposit.enableToken'),
      content: t('deposit.guideEnable'),
    },
  ]

  const networkOptions = useMemo(() => {
    const options = networks.map((net) => {
      return {
        id: net.chainId,
        value: net.chainName,
        coinType: net.coinType,
        tokenAddress: net.tokenAddress,
        depositMin: net.depositMin,
        url: getChainLogo(net.chainId),
      }
    })
    return options
  }, [getChainLogo, networks])

  useEffect(() => {
    if (!guideKey) {
      setIsFirstGuide(true)
    }
  }, [])

  // 用户引导时自动帮填默认项
  useEffect(() => {
    if (isFirstGuide || run) {
      setStep(4)
      if (tokenOptions && tokenOptions.length > 0) {
        setSelectedDepositToken(tokenOptions[0].id)
        const filteredNetworks = depositList.filter(
          (token) => formatToken(token.tokenSymbol) === tokenOptions[0].value && token.chainName,
        )
        setNetworks(filteredNetworks)
        if (filteredNetworks && filteredNetworks.length > 0) {
          setSelectedNetwork(filteredNetworks[0].chainId)
          fetchAddressList(filteredNetworks[0].coinType)
          setTokenAddress(filteredNetworks[0].tokenAddress)
          setMinAmount(filteredNetworks[0].depositMin)
        }
      }
    }
  }, [isFirstGuide, tokenOptions, run, depositList])

  const resetNetworks = useCallback(
    (item) => {
      const filteredNetworks = depositList.filter(
        (token) => formatToken(token.tokenSymbol) === item.value && token.chainName,
      )
      setNetworks(filteredNetworks)
    },
    [depositList, setNetworks],
  )

  const handleTokenChange = (item) => {
    setStep(2)
    setSelectedDepositToken(item.id)
    // 过滤网络选项基于所选代币
    resetNetworks(item)
    setSelectedNetwork('')
    setToAddress('')
    setAddressQrCode('')
  }

  const handleNetChange = (item) => {
    setStep(4)
    setSelectedNetwork(item.id)
    fetchAddressList(item.coinType)
    setTokenAddress(item.tokenAddress)
    setMinAmount(item.depositMin)
  }

  const fetchAddressList = async (coinType) => {
    setLoadingAddress(true)
    const address = await fetchDepositAddress({ coinType })
    if (address) {
      setLoadingAddress(false)
      setToAddress(address)
      const QRCodeURL = `${address}`
      setAddressQrCode(QRCodeURL)
    } else {
      setTimeout(() => {
        fetchAddressList(coinType)
      }, 10000)
    }
  }

  useEffect(() => {
    const initialize = () => {
      if (tokenOptions && tokenOptions.length > 0) {
        // setSelectedDepositToken(tokenOptions[0].id)
        resetNetworks(tokenOptions[0])
      }
    }

    if (!initialToken) {
      initialize()
    }
  }, [depositList, initialToken, resetNetworks, tokenOptions])
  //弹窗跳转的初始值
  useEffect(() => {
    if (initialToken && initialToken.tabIdx === 0) {
      setSelectedDepositToken(formatToken(initialToken.token))
      const filteredNetworks = depositList.filter(
        (token) =>
          formatToken(token.tokenSymbol) === formatToken(initialToken.token) && token.chainName,
      )
      setNetworks(filteredNetworks)
      setSelectedNetwork(initialToken.network)
      //筛选目标网络充值信息
      const filteredNet = filteredNetworks.filter(
        (token) => formatToken(token.chainId) === initialToken.network && token.chainName,
      )

      if (!filteredNet?.length) return

      fetchAddressList(filteredNet[0].coinType)
      setTokenAddress(filteredNet[0].tokenAddress)
      setMinAmount(filteredNet[0].depositMin)
    }
  }, [initialToken, depositList])

  const selectTokenItem = useMemo(() => {
    const token = tokenOptions.find((t) => t.id === selectedDepositToken)
    return token
  }, [selectedDepositToken, tokenOptions])

  return (
    <Box
      className="depositSelect"
      sx={{
        marginTop: 2,
      }}
    >
      {!inDialog && (
        <NudexNoviceGuide
          steps={steps}
          run={run}
          setRun={changeRun}
          storageKey="cryptoDeposit-guide"
        />
      )}
      <NudexStep activeStep={step}>
        <Step>
          <StepTitle
            sx={{
              marginBottom: 2,
              fontSize: '16px',
            }}
          >
            {t('public.selectToken')}
          </StepTitle>
          <StepContent id="select-token">
            <Select
              selOptions={tokenOptions}
              onChange={handleTokenChange}
              defaultOption={selectedDepositToken}
              placeholder={t('public.selectToken')}
              isAll={false}
              tokenType="TOKEN"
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
                        backgroundColor: selectedDepositToken == item.value ? '#1f1f1f' : '',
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
                      <Typography>{multiLanguage(item.value)}</Typography>
                      {selectedDepositToken == item.value && (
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
            {t('public.selectNetwork')}
          </StepTitle>
          <StepContent id="select-network">
            <Select
              width={170}
              selOptions={networkOptions}
              defaultOption={selectedNetwork}
              placeholder={t('public.selectNetwork')}
              onChange={handleNetChange}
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
                selectedNetwork={selectedNetwork}
                onClose={() => setShowNetWorkDrawer(false)}
                onChange={handleNetChange}
              />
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
            {t('deposit.depositAddress')}
          </StepTitle>
          <StepContent>
            <Stack
              direction={'row'}
              justifyContent={'center'}
              alignItems={'center'}
              spacing={2}
              sx={{
                background: '#141414',
                borderRadius: '10px',
                width: '100%',
                height: '112px',
                padding: 2,
              }}
            >
              {toAddress ? (
                <Stack
                  direction={'row'}
                  justifyContent={'justify-between'}
                  alignItems={'center'}
                  spacing={2}
                  sx={{
                    width: '100%',
                  }}
                  id="deposit-address"
                >
                  <Stack
                    direction={'row'}
                    justifyContent={'center'}
                    alignItems={'center'}
                    sx={{
                      background: '#fff',
                      padding: '4px',
                    }}
                    id="deposit-address"
                  >
                    {addressQrCode ? (
                      <QRCodeSVG size={72} id="qrCode" value={addressQrCode} />
                    ) : (
                      <CircularProgress />
                    )}
                  </Stack>{' '}
                  <Typography
                    fontSize={14}
                    color="#fff"
                    sx={{
                      wordBreak: 'break-all',
                      flex: 1,
                    }}
                  >
                    {toAddress}
                  </Typography>
                  <NudexCopy text={toAddress} button />
                </Stack>
              ) : (
                <>
                  {loadingAddress ? (
                    <Stack
                      direction={'column'}
                      justifyContent={'center'}
                      alignItems={'center'}
                      spacing={1}
                    >
                      <Icon
                        name="icon-Progress-white"
                        width={20}
                        height={20}
                        className="loadingImg"
                      />
                      <Typography>{t('deposit.depositAddressLoading')}</Typography>
                    </Stack>
                  ) : (
                    <Typography>
                      {selectedNetwork ? t('deposit.depositAddressError') : t('deposit.needSelect')}
                    </Typography>
                  )}
                </>
              )}
            </Stack>
            {selectedDepositToken && selectedNetwork && (
              <>
                <Stack
                  direction={'row'}
                  alignItems={'center'}
                  sx={{
                    marginTop: 1,
                  }}
                >
                  <Typography component={'span'} color="rgba(255,255,255,0.6)" fontSize={14}>
                    {t('deposit.minAmount')}
                  </Typography>
                  <NudexTips
                    content={t('deposit.minAmountTip')}
                    iconColor="rgba(255,255,255,0.6)"
                  />
                  &nbsp;&nbsp;
                  <Typography color="#fff">
                    {' '}
                    {formatPrecisionUI(minAmount) + ' ' + selectedDepositToken}
                  </Typography>
                </Stack>
                {tokenAddress && tokenAddress !== '0x0000000000000000000000000000000000000000' ? (
                  <Stack direction={'row'} alignItems={'center'} justifyContent={'start'}>
                    <Typography component={'span'} color="rgba(255,255,255,0.6)" fontSize={14}>
                      {t('deposit.tokenContract')}
                    </Typography>{' '}
                    &nbsp;&nbsp;
                    <a
                      href={`${getExplorer(selectedNetwork)}/address/${tokenAddress}`}
                      target="_blank"
                      className="text-[#fff] underline"
                      rel="noreferrer"
                    >
                      {formatAddress(tokenAddress)}
                    </a>
                    <NudexCopy text={tokenAddress} />
                  </Stack>
                ) : (
                  <></>
                )}
              </>
            )}
          </StepContent>
        </Step>
        <Step>
          <StepTitle
            sx={{
              marginBottom: 2,
              fontSize: '16px',
            }}
          >
            {t('deposit.enableToken')}
          </StepTitle>
          <StepContent id="enable-token">
            <EnableToken tokenSymbol={selectTokenItem?.tokenSymbol} />
          </StepContent>
        </Step>
      </NudexStep>
    </Box>
  )
}
