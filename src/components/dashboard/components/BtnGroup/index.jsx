import { useMemo, useState, useEffect, memo, useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Stack, Typography } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import SaveIcon from '@mui/icons-material/Save'

import { useAuthPendingStore } from '@/models/useAuthPendingStore'
import AuthOperateDialog from '@/components/dashboard/components/authOperateDialog'
import { AuthType } from '@/components/dashboard/components/authOperateDialog/enum'
import { fetchAuthorizedStatus } from '@/apis'
import useEnvironmentDetection from '@/hooks/useEnvironmentDetection'

const ActionButton = ({ children, onClick, ...props }) => {
  const { isMobile } = useEnvironmentDetection()

  return (
    <Button
      variant={isMobile ? 'text' : 'contained'}
      size="small"
      sx={{
        justifyContent: isMobile ? 'flex-start' : 'center',
        pl: isMobile ? 0 : undefined,
        color: 'text.primary',
      }}
      onClick={onClick}
      {...props}
    >
      {children}
    </Button>
  )
}
// eslint-disable-next-line react/display-name
const BtnGroup = memo(({ tokenSymbol, item, refreshAuth }) => {
  const { isMobile } = useEnvironmentDetection()
  const { t } = useTranslation()
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [type, setType] = useState('')
  const authPending = useAuthPendingStore((state) => state.authPending)
  const setAuthPending = useAuthPendingStore((state) => state.setAuthPending)
  // 是否启用
  const isEnable = useMemo(() => {
    return item.authorizedAmount !== '0'
  }, [item.authorizedAmount])
  // 是否在pending中
  const authPendingInfo = useMemo(() => {
    return authPending?.find((item) => item.tokenOriginal === tokenSymbol)
  }, [authPending, tokenSymbol])

  const onOperateClick = (e) => {
    setType(e.type)
    setShowAuthDialog(true)
  }

  const checkStatus = useCallback(
    async (hash) => {
      const res = await fetchAuthorizedStatus({
        hash,
      })
      if (res?.status !== 'pending') {
        setAuthPending(authPending.filter((item) => item.hash !== hash))
      } else {
        setTimeout(() => {
          checkStatus(hash)
        }, 5000)
      }
    },
    [authPending, setAuthPending],
  )

  useEffect(() => {
    if (authPendingInfo) {
      checkStatus(authPendingInfo.hash)
    }
  }, [authPendingInfo, checkStatus])

  return (
    <>
      <Stack>
        {authPendingInfo ? (
          <LoadingButton
            size="small"
            variant={isMobile ? 'text' : 'contained'}
            loading
            loadingPosition="start"
            startIcon={<SaveIcon />}
            sx={{
              '& .MuiLoadingButton-loadingIndicatorStart': {
                color: isMobile ? 'text.primary' : 'inherit',
              },
            }}
          >
            <Typography color="text.primary">
              {authPendingInfo.type === AuthType.DISABLED
                ? t('trade.disableProgress')
                : t('trade.enableProgress')}
            </Typography>
          </LoadingButton>
        ) : (
          <Stack direction={isMobile ? 'column' : 'row'} sx={{ gap: isMobile ? 1.5 : 1 }}>
            {isEnable && (
              <>
                <ActionButton
                  color="secondary"
                  onClick={() =>
                    onOperateClick({
                      type: AuthType.MODIFY,
                    })
                  }
                >
                  {t('deposit.modify')}
                </ActionButton>
                {!+item.frozenOut && (
                  <ActionButton
                    color="secondary"
                    onClick={() =>
                      onOperateClick({
                        type: AuthType.DISABLED,
                      })
                    }
                  >
                    {t('deposit.disable')}
                  </ActionButton>
                )}
              </>
            )}
            {!isEnable && (
              <ActionButton
                onClick={() =>
                  onOperateClick({
                    type: AuthType.ENABLED,
                  })
                }
              >
                {t('deposit.enableSingleToken')}
              </ActionButton>
            )}
          </Stack>
        )}
      </Stack>

      <AuthOperateDialog
        show={showAuthDialog}
        authType={type}
        onClose={() => setShowAuthDialog(false)}
        onOpen={() => setShowAuthDialog(true)}
        tokenOriginal={tokenSymbol}
        onSuccess={() => {
          refreshAuth()
        }}
      />
    </>
  )
})

export default BtnGroup
