import { Button, Typography, Popover, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import { useQuery } from '@tanstack/react-query'

import useEnablePopoverStore from '@/models/useEnablePopoverStore'
import { fetchUserDepositList } from '@/apis'
import useAssets from '@/hooks/useAssets'

const AssetsMenuPopover = () => {
  const { t } = useTranslation()
  const { assets } = useAssets()
  const navigate = useNavigate()
  const [pendingIds, setPendingIds] = useState([])
  const [anchorEl, setAnchorEl] = useState(null)
  const [enablePolling, setEnablePolling] = useState(true)
  const enableTokens = useEnablePopoverStore((state) => state.enableTokens)
  const setEnableTokens = useEnablePopoverStore((state) => state.setEnableTokens)
  const showPopover = useEnablePopoverStore((state) => state.showPopover)
  const setShowPopover = useEnablePopoverStore((state) => state.setShowPopover)
  const closePopover = useEnablePopoverStore((state) => state.closePopover)

  const {
    data: { list = [] } = {
      list: [],
      totalCounts: 0,
      totalPages: 0,
    },
  } = useQuery({
    queryKey: ['depositHistory', status],
    queryFn: () =>
      fetchUserDepositList({
        startTime: Date.now() - 1 * 60 * 60 * 1000,
        endTime: Date.now(),
        tokenSymbol: undefined,
        status: undefined,
        pageSize: 10,
        pageNum: 1,
      }),
    staleTime: 1000 * 10,
    refetchInterval: enablePolling ? 10000 : false,
    onError: () => setEnablePolling(false),
  })

  useEffect(() => {
    if (!list || list.length === 0) return
    const currentNonSuccessIds = list
      .filter((item) => item.status !== 'success')
      .map((item) => item.tokenSymbol.split('_')[1])
    const changedTokens = Array.from(pendingIds).filter(
      (tokenSymbol) => !currentNonSuccessIds.includes(tokenSymbol),
    )
    if (changedTokens.length > 0) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      setTimeout(() => {
        setShowPopover(true)
        setEnableTokens(changedTokens)
      }, 2000)
    }
    setPendingIds(currentNonSuccessIds)
  }, [list])

  useEffect(() => {
    requestAnimationFrame(() => {
      const enableDepositButton = document.querySelector('.enable-deposite-btn')
      if (enableDepositButton) {
        setAnchorEl(enableDepositButton)
      }
    })
  }, [])

  useEffect(() => {
    const filtered = assets.filter((item) => enableTokens.includes(item.tokenSymbol))
    const isHasEnable = filtered.some((item) => item.authorizedAmount !== '0')
    if (isHasEnable) {
      closePopover()
    }
  }, [])

  return (
    <Popover
      open={showPopover}
      anchorEl={anchorEl}
      onClose={() => {
        closePopover()
      }}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      sx={{
        '& .MuiPaper-root': {
          marginTop: 1.5,
        },
        '& .MuiPopover-paper': {
          width: { xs: '100%', md: 304 },
          borderRadius: 2,
          padding: 2,
          background: 'linear-gradient(119.8deg, #B613E7 5.73%, #7600ED 81.79%)',
          position: 'relative',
        },
      }}
    >
      <Stack direction={'row'} justifyContent={'space-between'}>
        <Typography fontSize={16} fontWeight={700}>
          {t('deposit.depositSuccessful')}
        </Typography>
        <CloseIcon
          onClick={() => {
            closePopover()
          }}
          sx={{
            cursor: 'pointer',
          }}
        />
      </Stack>
      <Typography
        sx={{
          marginTop: 1,
          marginBottom: 2,
        }}
      >
        {t('deposit.startTrading')}
      </Typography>
      <Stack direction={'row'} justifyContent={'end'}>
        <Button
          variant="contained"
          color="light"
          onClick={() => {
            navigate('/dashboard/overview', {
              state: {
                tokenSymbols: [...new Set(enableTokens)],
              },
            })
            closePopover()
          }}
          sx={{
            width: 120,
          }}
        >
          {t('deposit.enableAsset')}
        </Button>
      </Stack>
    </Popover>
  )
}
export default AssetsMenuPopover
