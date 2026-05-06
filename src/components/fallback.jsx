import { Stack } from '@mui/material'

import PageLoading from '@/assets/img/pageLoading.gif'
import LoadingBg from '@/assets/img/loadingBg.png'

export default function Fallback() {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
      }}
    >
      <Stack
        alignItems="center"
        justifyContent="center"
        sx={{
          background: `url(${LoadingBg}) no-repeat center center`,
          backgroundSize: '100% 100% !important',
          width: 500,
          aspectRatio: 7 / 5,
          position: 'relative',
        }}
      >
        <img src={PageLoading} alt="" width={200} />
      </Stack>
    </Stack>
  )
}
