import { Grid2 as Grid, Typography, Paper, Divider, Stack } from '@mui/material'
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined'
import { useTranslation } from 'react-i18next'

export default function TokenTable({ tip, ...props }) {
  const { t } = useTranslation()
  return (
    <Paper sx={{ borderRadius: 2.5, mt: 2 }}>
      {tip && (
        <Stack direction="row" alignItems="start" spacing={0.5} sx={{ p: 2.5, pb: 0 }}>
          <InfoOutlinedIcon color="warning" sx={{ fontSize: 14 }} style={{ marginTop: '2px' }} />
          <Typography color="warning.main" fontSize={12} fontWeight={500}>
            {tip}
          </Typography>
        </Stack>
      )}
      <Grid container sx={{ p: 2.5 }}>
        <Grid size={2}>
          <Typography color="grey" fontSize={16} lineHeight={'20px'} fontWeight={500}>
            {t('faucet:token')}
          </Typography>
        </Grid>
        <Grid size={3}>
          <Typography color="grey" fontSize={16} lineHeight={'20px'} fontWeight={500}>
            {t('faucet:canClaim')}
          </Typography>
        </Grid>
        <Grid size={3}>
          <Typography color="grey" fontSize={16} lineHeight={'20px'} fontWeight={500}>
            {t('faucet:claimed')}
          </Typography>
        </Grid>
        <Grid size={4}>
          <Typography color="grey" fontSize={16} lineHeight={'20px'} fontWeight={500}>
            {t('faucet:action')}
          </Typography>
        </Grid>
      </Grid>
      <Divider />
      <Stack direction="column" gap={3} sx={{ p: 3 }}>
        {props.children}
      </Stack>
    </Paper>
  )
}
