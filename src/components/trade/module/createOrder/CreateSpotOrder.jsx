import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { ethers } from 'ethers'
import { Tab, Tooltip, Typography, Stack, Box } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { LoadingButton } from '@mui/lab'

import GridInput from '../../components/grid/GridInput'

import { NuvoSlider } from './NuvoSlider'

import NudexTabs from '@/components/basc-components/NudexTabs'
import { nuvoLogin, nuvo } from '@/utils/nuvo'
import useIsLogin from '@/hooks/nudex/useIslogin'
import { useUserStore } from '@/models/useUserStore'
import formatPriceUI from '@/utils/pairPriceDiget'
import OrderConfirmDialog from '@/components/trade/components/orderConfirmDialog'
import useFee from '@/hooks/useFee'
import { createOrder } from '@/apis'
import usePairStore from '@/models/usePairStore'
import useToast from '@/hooks/useToast'
import AvailableAmountRow from '@/components/trade/components/grid/AvailableAmountRow'
import useAvailableAmount from '@/hooks/useAvailableAmount'
import useCurrentTokenStatus from '@/hooks/useCurrentTokenStatus'
import useEventChannel from '@/hooks/useEventChannel'

const SLIPPAGE = 0.05

export default function CreateSpotOrder({ orderType, onInsufficient, onEditAvailableAmount }) {
  const { t } = useTranslation()
  const toast = useToast()
  const sellOnePrice = usePairStore((state) => state.sellOnePrice)
  const buyOnePrice = usePairStore((state) => state.buyOnePrice)
  const outerPrice = usePairStore((state) => state.outerPrice)
  const pairId = usePairStore((state) => state.pairId)
  const pair = usePairStore((state) => state.pair)
  const initDexAssets = useUserStore((state) => state.initDexAssets)
  const dPairPrice = usePairStore((state) => state.pairPrice)
  const [tradeType, setTradeType] = useState('limit')
  const [price, setPrice] = useState('')
  const [total, setTotal] = useState('')
  const [amount, setAmount] = useState('')
  const [slider, setSlider] = useState(0)
  const [priceError, setPriceError] = useState(false)
  const [amountError, setAmountError] = useState(false)
  const isLogin = useIsLogin()
  const [showConfirm, setShowConfirm] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const isSell = useMemo(() => orderType === 'sell', [orderType])
  const isLimit = useMemo(() => tradeType === 'limit', [tradeType])
  const fee = useFee()
  const priceRef = useRef(null)
  const amountRef = useRef(null)
  const {
    amountCanuseTokenA,
    amountCanuseTokenB,
    amountAuthorizedTokenA,
    amountAuthorizedTokenB,
    dexAssetTokenA,
    dexAssetTokenB,
  } = useAvailableAmount()
  const { isAuthPending } = useCurrentTokenStatus(isSell)
  const { on } = useEventChannel()

  const pairPrice = useMemo(() => {
    return formatPriceUI(dPairPrice, pairId, pair.tokenBDecimals, false)
  }, [dPairPrice, pair.tokenBDecimals, pairId])

  // 下单弹窗显示的total总价 + 手续费
  const orderTotal = useMemo(() => {
    const t = nuvo.mul(+amount, +price || 0)
    return nuvo.mul(t, isSell ? 1 - fee.maker : 1 + fee.taker)
  }, [amount, price, isSell, fee])

  const available = useMemo(() => {
    return isSell ? amountCanuseTokenA : amountCanuseTokenB
  }, [isSell, amountCanuseTokenA, amountCanuseTokenB])

  const maxBuy = useMemo(() => {
    let all = amountCanuseTokenB || 0
    all = nuvo.div(all, 1 + fee.taker)
    if (!isLimit) {
      all = nuvo.div(all, 1 + SLIPPAGE)
    }
    let m = nuvo.div(all, Number(!isLimit ? sellOnePrice : price || '0'))
    return nuvo.truncateDecimalPlaces(m, pair.tokenADecimals)
  }, [amountCanuseTokenB, fee.taker, isLimit, sellOnePrice, price, pair.tokenADecimals])

  const maxSell = useMemo(() => {
    let all = amountCanuseTokenA || 0
    all = nuvo.mul(all, !isLimit ? buyOnePrice : price || '0')
    return nuvo.mul(all, 1 - fee.taker)
  }, [amountCanuseTokenA, isLimit, buyOnePrice, price, fee.taker])

  const disabled = useMemo(() => {
    if (!isSell && !isLimit) {
      return !sellOnePrice
    }

    if (isSell && !isLimit) {
      return !buyOnePrice
    }

    return false
  }, [isSell, isLimit, sellOnePrice, buyOnePrice])

  const orderTitles = {
    'limit-buy': t('trade.limitBuy'),
    'limit-sell': t('trade.limitSell'),
    'market-buy': t('trade.marketBuy'),
    'market-sell': t('trade.marketSell'),
  }
  const titleKey = `${tradeType}-${orderType}`
  const dialogTitle = orderTitles[titleKey] || 'order'
  const operateTxtList = {
    'confirm-buy': t('trade.buyToken', { token: pair.tokenA }),
    'confirm-sell': t('trade.sellToken', { token: pair.tokenA }),
    'max-buy': t('trade.maxBuy'),
    'max-sell': t('trade.maxSell'),
  }
  const operateTxt = (operateType, tradeType) => {
    const key = `${operateType}-${tradeType}`
    return operateTxtList[key]
  }

  const calculateTotal = useCallback(
    ({ amount, price }) => {
      const t = nuvo.mul(amount, price)
      const total = nuvo.mul(t, isSell ? 1 - fee.maker : 1 + fee.taker)
      setTotal(total || '')
    },
    [isSell, fee.maker, fee.taker],
  )

  const updateSliderByAmount = useCallback(
    (amt) => {
      const max = !isSell ? maxBuy : amountCanuseTokenA || 0
      let v = 0
      if (nuvo.gt(amt, max)) {
        v = 100
      } else {
        v = nuvo.mul(Number(nuvo.div(+amt, +max)), 100)
      }
      setSlider(Number(nuvo.toFixed(v, 2)))
      setAmountError(false)
    },
    [maxBuy, amountCanuseTokenA, isSell],
  )

  const updateSlider = useCallback(
    (v) => {
      setSlider(v)
      const percent = Number(nuvo.div(v, 100))
      const max = !isSell ? maxBuy : amountCanuseTokenA || 0
      const amount = nuvo.truncateDecimalPlaces(nuvo.mul(percent, max), pair.amountDig)
      setAmount(+amount || '')
      calculateTotal({ amount, price })
      setAmountError(false)
    },
    [isSell, maxBuy, amountCanuseTokenA, pair.amountDig, calculateTotal, price],
  )

  const updateLimitMarket = (v) => {
    setTradeType(v)
    setPrice(pairPrice)
    updateSlider(0)
    setTotal('')
    setPriceError(false)
    setAmountError(false)
  }

  const checkOrder = async () => {
    if (!isLogin) return nuvoLogin()

    if (!Number(price) && isLimit) {
      priceRef.current.focus()
      setPriceError(true)
      return
    }
    if (!Number(amount)) {
      amountRef.current.focus()
      setAmountError(true)
      return
    }
    // 判断available/maxBuy是否为0
    const isZero = nuvo.lte(isSell ? available : maxBuy)
    const isExceed = nuvo.gt(+amount, isSell ? available : maxBuy)
    const authorizeToken = isSell ? amountAuthorizedTokenA : amountAuthorizedTokenB
    // 启用额度大于等于资产
    const dexAsset = isSell ? dexAssetTokenA : dexAssetTokenB
    if (nuvo.gte(+authorizeToken, dexAsset?.amount)) {
      // available/maxBuy等于0，余额不足，弹窗去选择充值
      if (isZero || isExceed) {
        onInsufficient()
        return
      }
    } else {
      // 有剩余授权额度提示授权
      if (isExceed) {
        onInsufficient()
        return
      }
    }
    setShowConfirm(true)
  }

  const confirmOrder = async () => {
    setShowConfirm(false)
    setConfirmLoading(true)
    const formatPrice = ethers.parseUnits(String(price), pair.tokenBDecimals).toString()
    const formatAmount = ethers.parseUnits(String(amount), pair.tokenADecimals).toString()

    const isSuccess = await createOrder({
      pairId,
      orderType,
      quantity: formatAmount,
      price: isLimit ? formatPrice : '0',
      tradeType: tradeType,
    }).catch((error) => {
      toast.error(error.msg)
    })

    setConfirmLoading(false)

    if (isSuccess) {
      toast.success(t('trade.createSuccess'))
      initDexAssets()
    }
  }

  const handleAmountChange = (v) => {
    setAmountError(false)
    setAmount(v)
    if (!price || !+v) {
      setTotal('')
      updateSliderByAmount(0)
      return
    }

    updateSliderByAmount(v)
    calculateTotal({ amount: v, price })
  }

  const handlePriceChange = (v) => {
    setPriceError(false)
    setPrice(v)
    if (!amount || !+v) return setTotal('')

    calculateTotal({ amount, price: v })
    // update slider after maxBuy update
  }

  const handleTotalChange = (v) => {
    setTotal(v)
    if (!price || !+v) {
      setAmount('')
      updateSliderByAmount(0)
      return
    }

    const t = Number(nuvo.div(v, isSell ? 1 - fee.maker : 1 + fee.taker))
    const amount = Number(nuvo.div(t, Number(price))).toFixed(pair.amountDig)
    setAmount(amount || '')
    updateSliderByAmount(amount)
  }

  // update slider on price change, wait for maxBuy update
  useEffect(() => {
    if (+amount) {
      updateSliderByAmount(amount)
    }
  }, [maxBuy, isSell, amount])

  useEffect(() => {
    setPriceError(false)
    setAmountError(false)
    updateSlider(0)
    setTotal('')
  }, [pairId, orderType])

  useEffect(() => {
    // 初始化价格输入框为当前价
    setPrice(pairPrice)
    setPriceError(false)
  }, [pairPrice])

  useEffect(() => {
    if (!outerPrice) return
    handlePriceChange(outerPrice)
  }, [outerPrice])

  useEffect(() => {
    on('orderBookPrice', (price) => {
      handlePriceChange(price)
    })
  }, [])

  return (
    <>
      <NudexTabs value={tradeType} onChange={(_, value) => updateLimitMarket(value)}>
        <Tab value="limit" label={t('trade.limit')} />
        <Tab value="market" label={t('trade.market')} />
      </NudexTabs>
      <Stack direction="column" gap={1}>
        {isLimit ? (
          <GridInput
            placeholder={t('trade.orderPrice')}
            label={t('trade.price')}
            endLabel={pair.tokenB}
            value={price}
            onChange={handlePriceChange}
            textAlign="left"
            maximumFractionDigits={pair.priceDig}
            ref={priceRef}
            error={priceError}
            helpertext={t('trade.orderPriceTips')}
          />
        ) : (
          <GridInput
            placeholder={t('trade.bestPrice')}
            label={t('trade.price')}
            value=""
            endLabel={pair.tokenB}
            textAlign="left"
            disabled
          />
        )}
        <GridInput
          label={t('trade.amount')}
          placeholder={t('trade.minAmount', { minTradeBaseToken: pair.minAmount })}
          endLabel={pair.tokenA}
          endTooltip={pair.tokenA.includes('...') && pair.tokenASymbol}
          value={amount}
          onChange={handleAmountChange}
          textAlign="left"
          maximumFractionDigits={pair.amountDig}
          ref={amountRef}
          error={amountError}
          helpertext={t('trade.quantityTips')}
        />
        <Box sx={{ px: 1.5, mt: '0 !important' }}>
          <NuvoSlider
            onChange={(event) => updateSlider(event.target.value)}
            defaultValue={0}
            value={slider}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => +value.toFixed(0)}
            marks={[
              { value: 0, label: '0%' },
              { value: 25, label: '25%' },
              { value: 50, label: '50%' },
              { value: 75, label: '75%' },
              { value: 100, label: '100%' },
            ]}
          />
        </Box>
        {isLimit && (
          <GridInput
            label={t('trade.total')}
            endLabel={pair.tokenB}
            placeholder={t('trade.total')}
            value={total}
            onChange={handleTotalChange}
            textAlign="left"
          />
        )}
      </Stack>

      <Stack direction="column" gap={2}>
        <AvailableAmountRow
          isSell={isSell}
          onEdit={onEditAvailableAmount}
          fontSize={14}
          sx={{ mt: 2 }}
        />
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body1" color="secondary">
            {operateTxt('max', orderType)}
          </Typography>
          <Typography variant="body1">
            {!isSell ? (
              <span>
                {+maxBuy ? formatPriceUI(maxBuy, pair.tokenAOriginal, 0) : '--'}&nbsp;
                <Tooltip placement="top" title={pair.tokenA.includes('...') && pair.tokenASymbol}>
                  <span>{pair.tokenA}</span>
                </Tooltip>
              </span>
            ) : (
              <span>
                {+maxSell ? maxSell : '--'} {pair.tokenB}
              </span>
            )}
          </Typography>
        </Stack>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body1" color="secondary">
            {t('trade.makerFee')}
          </Typography>
          <Typography variant="body1">
            {fee.makerRatio}/{fee.takerRatio}
          </Typography>
        </Stack>
        <LoadingButton
          id="trade-start"
          fullWidth
          variant="contained"
          loading={isAuthPending || confirmLoading}
          disabled={disabled}
          sx={{
            fontWeight: 700,
            background: disabled
              ? undefined
              : orderType === 'buy'
                ? '#14C78B !important'
                : '#F44C62 !important',
          }}
          onClick={() => checkOrder()}
        >
          {isAuthPending ? t('trade.progress') : operateTxt('confirm', orderType)}
        </LoadingButton>
      </Stack>

      <OrderConfirmDialog
        show={showConfirm}
        dialogTitle={dialogTitle}
        pairId={pairId}
        pair={pair}
        orderType={orderType}
        tradeType={tradeType}
        price={price}
        amount={amount}
        fee={fee}
        total={orderTotal}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmOrder}
      />
    </>
  )
}
