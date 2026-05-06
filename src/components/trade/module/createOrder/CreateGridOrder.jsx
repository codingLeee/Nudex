import { useEffect, useState, useMemo } from 'react'
import {
  Box,
  Stack,
  Typography,
  Tooltip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material'
import { LoadingButton } from '@mui/lab'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { useTranslation } from 'react-i18next'

import GridInput from '../../components/grid/GridInput'
import GridAmountInput from '../../components/grid/GridAmountInput'
import GridSelect from '../../components/grid/GridSelect'
import AvailableAmountRow from '../../components/grid/AvailableAmountRow'

import { NuvoSlider } from './NuvoSlider'

import useAvailableAmount from '@/hooks/useAvailableAmount'
import useToast from '@/hooks/useToast'
import useEventChannel from '@/hooks/useEventChannel'

export default function CreateGridOrder({ onInsufficient, onEditAvailableAmount }) {
  const minAmount = 10.45
  const { t } = useTranslation()
  // basic
  const [lowestPrice, setLowestPrice] = useState('')
  const [highestPrice, setHighestPrice] = useState('')
  const [type, setType] = useState('arithmetic')
  const [gridAmount, setGridAmount] = useState('')
  const [slider, setSlider] = useState(0)
  const [amount, setAmount] = useState('')
  // validation
  const [lowestPriceError, setLowestPriceError] = useState(false)
  const [highestPriceError, setHighestPriceError] = useState(false)
  const [amountError, setAmountError] = useState(false)
  const [stopLossPriceError, setStopLossPriceError] = useState(false)
  const [takeProfitPriceError, setTakeProfitPriceError] = useState(false)
  // advanced
  const [startCondition, setStartCondition] = useState('not_set')
  const [startTriggerPrice, setStartTriggerPrice] = useState('')
  const [terminateCondition, setTerminateCondition] = useState('not_set')
  const [terminateTriggerPrice, setTerminateTriggerPrice] = useState('')
  const [stopLossPrice, setStopLossPrice] = useState('')
  const [takeProfitPrice, setTakeProfitPrice] = useState('')
  // loading
  const [loading, setLoading] = useState(false)

  const { amountCanuseTokenB: availableAmount } = useAvailableAmount()
  const toast = useToast()
  const { emit } = useEventChannel()

  // validate form
  const isValid = useMemo(() => {
    return (
      +lowestPrice &&
      +highestPrice &&
      +gridAmount &&
      +amount &&
      !lowestPriceError &&
      !highestPriceError &&
      !amountError &&
      !stopLossPriceError &&
      !takeProfitPriceError
    )
  }, [
    lowestPrice,
    highestPrice,
    gridAmount,
    amount,
    lowestPriceError,
    highestPriceError,
    amountError,
    stopLossPriceError,
    takeProfitPriceError,
  ])

  const triggerOptions = useMemo(() => {
    return [
      {
        label: t('grid:notSet'),
        value: 'not_set',
      },
      {
        label: t('grid:triggerOnPrice'),
        value: 'trigger_on_price',
      },
    ]
  }, [t])

  // update amount based on slider
  const updateSlider = (value) => {
    setSlider(value)
    const amount = +(availableAmount * (value / 100)).toFixed(3)
    setAmount(amount || '')
    setAmountError(amount < minAmount)
  }

  const validateHighestPrice = () => {
    setHighestPriceError(+highestPrice <= +lowestPrice)
  }

  const validateLowestPrice = () => {
    if (+lowestPrice && +highestPrice) {
      setLowestPriceError(+lowestPrice >= +highestPrice)
    } else {
      setLowestPriceError(false)
    }
  }

  const validateAmount = () => {
    setAmountError(+amount < minAmount)
  }

  // stop loss price is optional, only validate if it is set
  const validateStopLossPrice = () => {
    if (+stopLossPrice) {
      setStopLossPriceError(+stopLossPrice >= +lowestPrice)
    } else {
      setStopLossPriceError(false)
    }
  }

  // take profit price is optional, only validate if it is set
  const validateTakeProfitPrice = () => {
    if (+takeProfitPrice) {
      setTakeProfitPriceError(+takeProfitPrice <= +highestPrice)
    } else {
      setTakeProfitPriceError(false)
    }
  }

  const resetBasic = () => {
    // basic form
    setLowestPrice('')
    setHighestPrice('')
    setGridAmount('')
    setAmount('')
    setSlider(0)
    // validation
    setLowestPriceError(false)
    setHighestPriceError(false)
    setAmountError(false)
  }

  const resetAdvanced = () => {
    // advanced form
    setStartCondition('not_set')
    setTerminateCondition('not_set')
    setStartTriggerPrice('')
    setTerminateTriggerPrice('')
    setStopLossPrice('')
    setTakeProfitPrice('')
    // validation
    setStopLossPriceError(false)
    setTakeProfitPriceError(false)
  }

  const handleAccordionChange = (event, expanded) => {
    if (!expanded) {
      resetAdvanced()
    }
  }

  const handleCreate = async () => {
    if (amount > availableAmount) {
      onInsufficient()
      return
    }

    setLoading(true)
    setTimeout(() => {
      emit('grid:order:create')
      toast.success(t('grid:toast.createSuccessContent'), {
        title: t('grid:toast.createSuccessTitle'),
      })
      setLoading(false)
      // reset
      resetBasic()
      resetAdvanced()
    }, 2000)
  }

  // update slider when amount changes
  useEffect(() => {
    const percentage = (amount / availableAmount) * 100
    setSlider(percentage || 0)
  }, [amount, availableAmount])

  useEffect(() => {
    console.log(
      lowestPrice,
      highestPrice,
      type,
      gridAmount,
      amount,
      slider,
      startCondition,
      terminateCondition,
      startTriggerPrice,
      terminateTriggerPrice,
      stopLossPrice,
      takeProfitPrice,
    )
  }, [
    lowestPrice,
    highestPrice,
    type,
    gridAmount,
    amount,
    slider,
    startCondition,
    terminateCondition,
    startTriggerPrice,
    terminateTriggerPrice,
    stopLossPrice,
    takeProfitPrice,
  ])

  return (
    <Box>
      <Stack direction="column" spacing={2} mt={2}>
        <GridInput
          startLabel={t('grid:lowestPrice')}
          endLabel="USDT"
          placeholder=""
          startTooltip={t('grid:tips.lowestPrice')}
          tooltipMinWidth="390px"
          value={lowestPrice}
          onChange={setLowestPrice}
          onBlur={validateLowestPrice}
          error={lowestPriceError}
          helpertext={t('grid:helpertext.lowestPrice')}
        />
        <GridInput
          startLabel={t('grid:highestPrice')}
          endLabel="USDT"
          placeholder=""
          startTooltip={t('grid:tips.highestPrice')}
          tooltipMinWidth="390px"
          value={highestPrice}
          onChange={setHighestPrice}
          onBlur={validateHighestPrice}
          error={highestPriceError}
          helpertext={t('grid:helpertext.highestPrice')}
        />
        <Stack direction="column" spacing={0.5}>
          <GridAmountInput
            type={type}
            value={gridAmount}
            onValueChange={setGridAmount}
            onTypeChange={setType}
          />
          <Stack direction="row" alignItems="center" justifyContent="space-between">
            <Tooltip title={t('grid:tips.returnPerGrid')} arrow placement="top">
              <Typography
                color="secondary"
                fontSize={12}
                fontWeight={500}
                sx={{ textDecoration: 'underline dotted', cursor: 'pointer' }}
              >
                {t('grid:returnPerGrid')}
              </Typography>
            </Tooltip>
            <Typography fontSize={12} fontWeight={500}>
              -
            </Typography>
          </Stack>
        </Stack>
        <GridInput
          startLabel={t('grid:amount')}
          endLabel="USDT"
          placeholder={`>=${minAmount}`}
          value={amount}
          onChange={setAmount}
          onBlur={validateAmount}
          error={amountError}
          helpertext={t('grid:helpertext.amount', { minAmount })}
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

        <AvailableAmountRow available={100} onEdit={onEditAvailableAmount} />

        <Accordion sx={{ '&::before': { display: 'none' } }} onChange={handleAccordionChange}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              padding: 0,
              backgroundColor: '#141414',
              height: 30,
              minHeight: 30,
              '&.Mui-expanded': {
                height: 30,
                minHeight: 30,
              },
            }}
          >
            <Typography fontWeight={500}>{t('grid:advanced')}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ p: 0, pb: 1, backgroundColor: '#141414' }}>
            <Stack direction="column" spacing={2}>
              <Stack direction="column" spacing={startCondition === 'trigger_on_price' ? 1 : 0}>
                <Stack direction="column" spacing={0}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ height: 30 }}
                  >
                    <Typography fontSize={12} fontWeight={500}>
                      {t('grid:startCondition')}
                    </Typography>
                    <GridSelect
                      options={triggerOptions}
                      value={startCondition}
                      onChange={setStartCondition}
                      fontSize={12}
                      sx={{ marginRight: -1 }}
                    />
                  </Stack>
                  {startCondition === 'trigger_on_price' && (
                    <GridInput
                      startLabel={t('grid:triggerPrice')}
                      endLabel="USDT"
                      placeholder={t('grid:required')}
                      startTooltip={t('grid:tips.triggerPrice')}
                      tooltipMinWidth="390px"
                      value={startTriggerPrice}
                      onChange={setStartTriggerPrice}
                    />
                  )}
                </Stack>
                <Stack direction="column" spacing={0}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ height: 30 }}
                  >
                    <Typography fontSize={12} fontWeight={500}>
                      {t('grid:terminationCondition')}
                    </Typography>
                    <GridSelect
                      options={triggerOptions}
                      value={terminateCondition}
                      onChange={setTerminateCondition}
                      fontSize={12}
                      sx={{ marginRight: -1 }}
                    />
                  </Stack>
                  {terminateCondition === 'trigger_on_price' && (
                    <GridInput
                      startLabel={t('grid:triggerPrice')}
                      endLabel="USDT"
                      placeholder={t('grid:required')}
                      startTooltip={t('grid:tips.triggerPrice')}
                      tooltipMinWidth="390px"
                      value={terminateTriggerPrice}
                      onChange={setTerminateTriggerPrice}
                    />
                  )}
                </Stack>
              </Stack>
              <GridInput
                startLabel={t('grid:stopLossPrice')}
                endLabel="USDT"
                placeholder={t('grid:optional')}
                startTooltip={t('grid:tips.stopLossPrice')}
                tooltipMinWidth="390px"
                value={stopLossPrice}
                onChange={setStopLossPrice}
                onBlur={validateStopLossPrice}
                error={stopLossPriceError}
                helpertext={t('grid:helpertext.stopLossPrice')}
              />
              <GridInput
                startLabel={t('grid:takeProfitPrice')}
                endLabel="USDT"
                placeholder={t('grid:optional')}
                startTooltip={t('grid:tips.takeProfitPrice')}
                tooltipMinWidth="390px"
                value={takeProfitPrice}
                onChange={setTakeProfitPrice}
                onBlur={validateTakeProfitPrice}
                error={takeProfitPriceError}
                helpertext={t('grid:helpertext.takeProfitPrice')}
              />
            </Stack>
          </AccordionDetails>
        </Accordion>

        <LoadingButton
          variant="contained"
          size="large"
          fullWidth
          disabled={!isValid}
          onClick={handleCreate}
          loading={loading}
        >
          {t('grid:create')}
        </LoadingButton>
      </Stack>
    </Box>
  )
}
