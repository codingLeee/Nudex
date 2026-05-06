import { Tab, styled } from '@mui/material'
import { TabContext, TabList } from '@mui/lab'

const StyledTabList = styled(TabList)({
  height: 32,
  minHeight: 32,
  backgroundColor: '#1f1f1f',
  '& .MuiTabs-indicator': { display: 'none' },
})

const StyledTab = styled(Tab)({
  textTransform: 'none',
  flex: 1,
  height: 32,
  minHeight: 32,
  '&.Mui-selected': {
    backgroundColor: '#404040',
    color: '#fff',
  },
})

export default function GridTypeTabs() {
  return (
    <TabContext value="2">
      <StyledTabList>
        <StyledTab label="Auto" value="1" disabled />
        <StyledTab label="Manual" value="2" />
      </StyledTabList>
    </TabContext>
  )
}
