import { Box, Typography, Stack } from '@mui/material'
import { useTranslation } from 'react-i18next'

import CustomDrawer from './CustomDrawer'

import { useLanguage } from '@/language'
import TokenLogo from '@/components/public/tokenLogo'
import Icon from '@/components/public/icon'

const baseTokenOriginal = import.meta.env.VITE_BASE_TOKEN_ORIGINAL

export default function NetworkSelectMobile({
  showDrawer,
  networkOptions,
  selectedNetwork,
  onClose,
  onChange,
}) {
  const multiLanguage = useLanguage()
  const { t } = useTranslation()
  return (
    <CustomDrawer
      title={t('public.selectNetwork')}
      anchor={'bottom'}
      showDrawer={showDrawer}
      onClose={onClose}
    >
      <Box>
        {networkOptions.map((item, index) => (
          <Stack
            direction={'row'}
            key={index}
            spacing={1}
            alignItems={'center'}
            sx={{
              height: '48px',
              padding: '0 24px',
              backgroundColor: selectedNetwork == item.id ? '#1f1f1f' : '',
            }}
            onClick={() => {
              onChange(item)
              onClose()
            }}
          >
            {item.url ? (
              <img className={`w-[26px] h-[26px] rounded-full`} src={item.url} />
            ) : (
              <Stack direction={'row'} alignItems={'center'}>
                <TokenLogo pairId={`NUDEX_${item.value}_0/${baseTokenOriginal}`} type="small" />
              </Stack>
            )}
            <Typography>{multiLanguage(item.value)}</Typography>
            {selectedNetwork == item.id && (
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
  )
}
