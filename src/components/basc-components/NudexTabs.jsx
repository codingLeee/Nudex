import { Tabs, styled } from '@mui/material'

const NudexTabs = styled(Tabs)({
  minHeight: 0,
  padding: '13px 0',
  '& .MuiTabs-flexContainer': {
    gap: 16,
  },
  '& .MuiTabs-indicator': {
    backgroundColor: '#fff',
  },
  '& .MuiTab-root': {
    padding: '3px 0',
    textTransform: 'none',
    minWidth: 0,
    minHeight: 0,
    '&.Mui-selected': {
      color: '#fff',
    },
  },
})

export default NudexTabs
