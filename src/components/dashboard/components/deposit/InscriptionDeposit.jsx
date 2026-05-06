import { useState, useEffect, useRef, useMemo } from 'react'
import { ethers } from 'ethers'
import { useTranslation } from 'react-i18next'
import useLocalStorage from 'react-use-localstorage'
import { Box, Typography, Stack, Button } from '@mui/material'

import CustomDrawer from './CustomDrawer'
import EnableToken from './enableToken'
import NetworkSelectMobile from './NetworkSelectMobile'

import './style.scss'
import Select from '@/components/dashboard/components/select'
import { useUserStore, formatToken } from '@/models/useUserStore'
import { fetchDepositAddress } from '@/apis'
import useMetisProvider from '@/hooks/useMetisProvider'
import { NudexStep, StepTitle, StepContent, Step } from '@/components/basc-components/NudexStep'
import NudexNoviceGuide from '@/components/basc-components/NudexNoviceGuide'
import useToast from '@/hooks/useToast'
import Icon from '@/components/public/icon'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const InscriptionContent = ({
  filteredTokenList,
  handleTokenChange,
  activeIndex,
  ownedTokens,
  handleOwnedTokenChange,
  format,
  selectedToken,
}) => {
  const { t } = useTranslation()
  const { isMobile, size } = useEnvironmentDetection()

  return (
    <Stack
      direction={'row'}
      alignItems={'center'}
      justifyContent={'space-between'}
      spacing={1}
      sx={{
        zIndex: 2,
        padding: 1,
        position: !isMobile ? 'absolute' : '',
        top: !isMobile ? 'calc(100% + 5px)' : '',
        left: !isMobile ? 0 : '',
        background: !isMobile ? '#141414' : '',
        width: '100%',
        height: '314px',
        borderRadius: '8px',
        boxShadow: '0px 17px 21.3px 0px rgba(0, 0, 0, 0.35),0px 7px 8.9px 0px rgba(0, 0, 0, 0.4)',
      }}
    >
      <Box
        sx={{
          flex: 1,
          height: '100%',
          overflowX: 'auto',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          '&::webkitScrollbar': 'none',
        }}
      >
        {filteredTokenList.map((item, index) => (
          <Stack
            key={index}
            direction={'row'}
            justifyContent={'space-between'}
            onClick={() => handleTokenChange(item, index)}
            sx={{
              borderRadius: '4px',
              padding: 1,
              cursor: 'pointer',
              width: '100%',
              '&:hover': {
                background: '#262626',
                opacity: 0.8,
              },
            }}
          >
            <Stack direction={'row'} alignItems={'center'} spacing={1}>
              {item.dataurl ? (
                <img src={item.dataurl} alt="" className="w-6 h-6 rounded-full object-cover" />
              ) : (
                <Stack
                  direction={'row'}
                  alignItems={'center'}
                  justifyContent={'center'}
                  sx={{
                    width: '24px',
                    height: '24px',
                    background: '#6c6e72',
                    borderRadius: '100%',
                    fontSize: 12,
                    color: '#fff',
                  }}
                >
                  {item.name.slice(0, 1)}
                </Stack>
              )}
              <Stack direction={'column'}>
                <Typography
                  sx={{
                    maxWidth: '150px',
                    overflow: 'hidden',
                    whiteSpace: 'nowrap',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {item.name}
                </Typography>
                <Typography color="#fff6">{item.ownedTokens.length}</Typography>
              </Stack>
            </Stack>
            {activeIndex === index ? <img src="/img/market/active-arrow.svg" alt="" /> : <></>}
          </Stack>
        ))}
      </Box>
      <Box
        sx={{
          flex: 1,
          height: '100%',
          overflow: 'auto',
          scrollbarWidth: 'none',
          '&::webkitScrollbar': 'none',
        }}
      >
        {ownedTokens.length > 0 ? (
          <>
            {ownedTokens.map((item, index) => (
              <Stack
                key={index}
                direction={'row'}
                justifyContent={'space-between'}
                onClick={() => handleOwnedTokenChange(item, index)}
                sx={{
                  padding: '11px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  '&:hover': {
                    background: '#262626',
                  },
                }}
              >
                <Typography color={'ffffff66'}>{format(item.tokenId)}</Typography>
                <Typography>{item.amount}</Typography>
              </Stack>
            ))}
          </>
        ) : (
          <Box textAlign={'center'}>
            <Typography
              fontSize={12}
              textAlign={'center'}
              color="#fff9"
              sx={{
                lineHeight: '20px',
                marginBottom: 2,
                marginTop: 3,
              }}
            >
              {t('deposit.noTokenTips')}
            </Typography>
            <Button
              sx={{ width: '184px' }}
              size="large"
              variant="contained"
              onClick={() => window.open('https://nuscriptions-testnet.vercel.app/', '_blank')}
            >
              <Typography
                fontWeight={700}
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {t('deposit.gain')} &nbsp;
                {selectedToken?.name || ''}
              </Typography>
            </Button>
          </Box>
        )}
      </Box>
    </Stack>
  )
}

export default function InscriptionDeposit(props) {
  const { initialInscription, changeRun, run, inDialog } = props
  const toast = useToast()
  const depositList = useUserStore((state) => state.depositList)
  const provider = useMetisProvider()
  const allTokenList = useUserStore((state) => state.allTokenList)
  const initAllTokenList = useUserStore((state) => state.initAllTokenList)
  const ownedTokensList = useUserStore((state) => state.ownedTokensList)
  const setOwnedTokensList = useUserStore((state) => state.setOwnedTokensList)
  const [inscriptionAddress, setInscriptionAddress] = useState('')
  const [tokenList, setTokenList] = useState([])
  const [selectedToken, setSelectedToken] = useState(null)
  const [ownedTokens, setOwnedTokens] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeTokenIndex, setActiveTokenIndex] = useState(0)
  const [network, setNetwork] = useState()
  const [showInscription, setShowInscription] = useState(false)
  const [step, setStep] = useState(1)
  const menuRef = useRef()
  const [guideKey] = useLocalStorage('tokenSelector-guide')
  const { t } = useTranslation()
  const { isMobile, size } = useEnvironmentDetection()
  const [showNetWorkDrawer, setShowNetWorkDrawer] = useState(false)

  const steps = [
    {
      target: '#select-network',
      title: t('public.selectNetwork'),
      content: t('deposit.guideSelectNet'),
      disableBeacon: true,
    },
    {
      target: '#deposit-address',
      title: t('public.depositInscription'),
      content: t('deposit.guideInscription'),
    },
    {
      target: '#enable-token',
      title: t('deposit.enableToken'),
      content: t('deposit.guideEnable'),
    },
  ]

  useEffect(() => {
    if (!guideKey || run) {
      setNetwork(59902)
      setStep(3)
    }
  }, [run, guideKey])

  const format = (address) => {
    return address.slice(0, 6) + '...' + address.slice(-4)
  }
  const fetchData = async () => {
    await initAllTokenList()
    ownedTokensList.forEach((ownedToken) => {
      const sameToken = allTokenList.find((token) => token.name === ownedToken.ticker)
      if (sameToken) {
        const hasSame = sameToken.ownedTokens.some((obj) => obj.tokenId === ownedToken.tokenId)
        if (!hasSame) {
          sameToken.ownedTokens.push({
            tokenId: ownedToken.tokenId,
            amount: ownedToken.amount,
            type: sameToken.type,
            name: sameToken.name,
          })
        }
      }
    })
    allTokenList.sort((a, b) => (b.ownedTokens.length || 0) - (a.ownedTokens.length || 0))
    setTokenList(allTokenList)
  }
  const fetchToAddress = async () => {
    const address = await fetchDepositAddress({ coinType: 'EVM' })
    if (address) {
      setInscriptionAddress(address)
    }
  }

  useEffect(() => {
    fetchToAddress()
    fetchData()
  }, [ownedTokensList])

  const tokenize = async (closeLoading) => {
    const token = selectedToken.ownedTokens[activeTokenIndex]
    if (!token) {
      closeLoading()
      return
    }
    const message = {
      p: token.type,
      op: 'tsf',
      tick: token.name,
      id: token.tokenId,
    }
    const s = `data:,${JSON.stringify(message)}`
    try {
      const signer = await provider.getSigner()
      const tx = await signer.sendTransaction({
        to: inscriptionAddress,
        value: ethers.parseEther('0'),
        data: ethers.hexlify(ethers.toUtf8Bytes(s)),
      })
      const receipt = await tx.wait()
      if (receipt.hash) {
        toast.success(t('deposit.depositSuccessTip'))
        // 成功后临时移除已 tokenize 的 token
        // 找到 tokenList 中的对应 token 项并删除
        const updatedOwnedTokensList = ownedTokensList.filter(
          (ownedToken) => ownedToken.tokenId !== token.tokenId,
        )

        setOwnedTokensList(updatedOwnedTokensList) // 更新全局状态
        // 更新当前选中的 token 和拥有的 tokens
        const updatedOwnedTokens = ownedTokens.filter((_, index) => index !== activeTokenIndex)
        setOwnedTokens(updatedOwnedTokens)

        if (updatedOwnedTokens.length > 0) {
          setActiveTokenIndex(0) // 重置 activeTokenIndex
        } else {
          setSelectedToken(null) // 如果没有剩余的 token，清空 selectedToken
        }
      }
    } catch (error) {
      console.error('tokenize error', error)
      if ([-90003, 1000, 'ACTION_REJECTED'].includes(error.code)) {
        toast.error(t('deposit.userRejicted'))
      } else {
        toast.error(`Transaction error: ${error.message}`)
      }
    }
    closeLoading()
  }

  const filteredTokenList = useMemo(() => {
    const uniqueInscriptions = new Set(
      depositList
        .filter((token) => token.tokenSymbol && token.tokenType === 'INSCRIPTION')
        .map((token) => formatToken(token.tokenSymbol)),
    )
    const list = tokenList.filter((token) => uniqueInscriptions.has(token.name))
    return list
  }, [depositList, tokenList])

  useEffect(() => {
    if (filteredTokenList.length > 0) {
      setSelectedToken(filteredTokenList[activeIndex])
      setOwnedTokens(filteredTokenList[activeIndex].ownedTokens)
    }
  }, [filteredTokenList, activeIndex])
  useEffect(() => {
    if (initialInscription && filteredTokenList.length > 0) {
      const initialIndex = filteredTokenList.findIndex(
        (item) => item.name === initialInscription.token,
      )
      if (initialIndex >= 0) {
        setActiveIndex(initialIndex)
        setSelectedToken(filteredTokenList[initialIndex])
        setOwnedTokens(filteredTokenList[initialIndex].ownedTokens)
        setActiveTokenIndex(0)
      }
    }
  }, [initialInscription, filteredTokenList.length])

  useEffect(() => {
    if (isMobile) return
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowInscription(false)
      }
    }

    if (showInscription) {
      document.addEventListener('click', handleClickOutside)
    }

    return () => {
      document.removeEventListener('click', handleClickOutside)
    }
  }, [showInscription])

  const handleTokenChange = (token, index) => {
    setSelectedToken(token)
    setOwnedTokens(token.ownedTokens)
    setActiveIndex(index)
    setActiveTokenIndex(0)
  }
  const handleOwnedTokenChange = (token, index) => {
    setShowInscription(false)
    setActiveTokenIndex(index)
  }
  const handleNetChange = (option) => {
    setNetwork(option.id)
    setStep(3)
  }
  const showData = (event) => {
    event.stopPropagation()
    setShowInscription(!showInscription)
  }
  const networkOptions = useMemo(() => {
    return [{ value: 'MetisSepolia', id: 59902, url: '/img/METIS.svg' }]
  }, [])

  const selectTokenItem = useMemo(() => {
    if (filteredTokenList.length > 0 && depositList.length > 0) {
      const inscriptions = depositList.find(
        (token) =>
          token.tokenSymbol &&
          token.tokenType === 'INSCRIPTION' &&
          formatToken(token.tokenSymbol) == filteredTokenList[activeIndex].name,
      )
      return inscriptions
    }
  }, [filteredTokenList, activeIndex, depositList])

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
          storageKey="tokenSelector-guide"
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
            {t('public.selectNetwork')}
          </StepTitle>
          <StepContent id="select-network">
            <Select
              placeholder={t('public.selectNetwork')}
              selOptions={networkOptions}
              defaultOption={network}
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
                display: isMobile ? 'block' : 'none',
              }}
            >
              <NetworkSelectMobile
                showDrawer={showNetWorkDrawer}
                networkOptions={networkOptions}
                selectedNetwork={network}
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
            {t('public.depositInscription')}
          </StepTitle>
          <StepContent
            id="deposit-address"
            sx={{
              maxWidth: 'calc(100vw - 70px)',
            }}
          >
            <Box
              ref={menuRef}
              sx={{
                padding: 2,
                borderRadius: '10px',
                border: '1px solid #1f1f1f',
                background: '#0d0d0d',
                marginBottom: 2,
                position: 'relative',
              }}
            >
              <Stack
                direction={'row'}
                alignItems={'center'}
                justifyContent={'space-between'}
                spacing={1}
                onClick={showData}
                sx={{
                  cursor: 'pointer',
                }}
              >
                {filteredTokenList.length > 0 && (
                  <>
                    <Stack direction={'row'} alignItems={'center'} spacing={1}>
                      {filteredTokenList[activeIndex].dataurl ? (
                        <img
                          className="w-6 h-6 rounded-full object-cover"
                          src={filteredTokenList[activeIndex].dataurl}
                          alt=""
                        />
                      ) : (
                        <Stack
                          direction={'row'}
                          alignItems={'center'}
                          spacing={1}
                          justifyContent={'center'}
                          sx={{
                            width: '24px',
                            height: '24px',
                            background: '#6c6e72',
                            borderRadius: '100%',
                            fontSize: 12,
                            color: '#fff',
                          }}
                        >
                          {filteredTokenList[activeIndex].name.slice(0, 1)}
                        </Stack>
                      )}
                      <Typography
                        sx={{
                          maxWidth: '150px',
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {filteredTokenList[activeIndex].name}
                      </Typography>
                      {ownedTokens.length > 0 && (
                        <Typography color="rgba(255,255,255,0.6)">
                          {format(ownedTokens[activeTokenIndex].tokenId) || ''}
                        </Typography>
                      )}
                    </Stack>
                    <Stack
                      direction={'row'}
                      alignItems={'center'}
                      justifyContent={'space-between'}
                      spacing={3}
                    >
                      {ownedTokens.length > 0 ? (
                        <Typography>{ownedTokens[activeTokenIndex].amount || ''}</Typography>
                      ) : (
                        <Typography>0</Typography>
                      )}
                      <Icon name="ArrowDown" width="18" height="18" className="color-icon" />
                    </Stack>
                  </>
                )}
              </Stack>
              <Box
                sx={{
                  display: isMobile ? 'none' : 'block',
                }}
              >
                {showInscription && (
                  <InscriptionContent
                    filteredTokenList={filteredTokenList}
                    handleTokenChange={handleTokenChange}
                    activeIndex={activeIndex}
                    ownedTokens={ownedTokens}
                    handleOwnedTokenChange={handleOwnedTokenChange}
                    format={format}
                    selectedToken={selectedToken}
                  />
                )}
              </Box>
              {isMobile && (
                <CustomDrawer
                  title={t('public.depositInscription')}
                  anchor={'bottom'}
                  showDrawer={showInscription}
                  onClose={() => setShowInscription(false)}
                >
                  <Box>
                    <InscriptionContent
                      filteredTokenList={filteredTokenList}
                      handleTokenChange={handleTokenChange}
                      activeIndex={activeIndex}
                      ownedTokens={ownedTokens}
                      handleOwnedTokenChange={handleOwnedTokenChange}
                      format={format}
                      selectedToken={selectedToken}
                    />
                  </Box>
                </CustomDrawer>
              )}
            </Box>
            {ownedTokens.length === 0 && (
              <Typography
                color="#f44c62"
                fontSize={12}
                textAlign={'left'}
                sx={{
                  lineHeight: 'normal',
                  minWidth: '50%',
                  height: '20px',
                  marginBottom: 1,
                }}
              >
                {t('deposit.insufficientTip')}
              </Typography>
            )}
            {ownedTokens.length === 0 ? (
              <Button
                fullWidth
                size="large"
                variant="contained"
                onClick={() => window.open('https://nuscriptions-testnet.vercel.app/', '_blank')}
              >
                <div className="overflow-hidden truncate max-w-[80%]">
                  {t('deposit.gain')} &nbsp;
                  {selectedToken?.name || ''}
                </div>
              </Button>
            ) : (
              <Button fullWidth size="large" variant="contained" onClick={tokenize}>
                {t('public.deposit')}
              </Button>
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
