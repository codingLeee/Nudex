import { Box, Typography, Stack, Drawer, styled } from '@mui/material'

import CloseMenu from '@/assets/img/CloseMenu.svg'

const StyleDrawer = styled(Drawer)(() => ({
  '& .MuiDrawer-paper': {
    borderRadius: '20px 20px 0 0',
    backgroundColor: '#141414',
    maxHeight: 'calc(100vh - 77px)',
    minHeight: '300px',
    padding: 0,
  },
}))

export default function CustomDrawer({ title, showDrawer, onClose, children }) {
  return (
    <StyleDrawer anchor={'bottom'} open={showDrawer} onClose={() => onClose()}>
      <Box>
        <Stack
          direction={'row'}
          justifyContent={'space-between'}
          alignItems={'center'}
          sx={{
            height: 72,
            padding: '0 12px',
          }}
        >
          <Typography fontSize={20} fontWeight={700}>
            {title}
          </Typography>
          <CloseMenu className="close" onClick={() => onClose()}></CloseMenu>
        </Stack>
        <Box
          sx={{
            maxHeight: 'calc(100vh - 149px)',
            overflow: 'auto',
          }}
        >
          {children}
        </Box>
      </Box>
    </StyleDrawer>
  )
}
