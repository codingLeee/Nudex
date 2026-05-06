import { ThemeProvider, createTheme } from '@mui/material'
import { StyledEngineProvider } from '@mui/material/styles'

import data from './theme'
// A theme with custom primary and secondary color.
// It's optional.
const theme = createTheme(data)
function withRoot(Component) {
  function ComponentWrapper(props) {
    // MuiThemeProvider makes the theme available down the React tree
    // thanks to React context.
    return (
      <StyledEngineProvider injectFirst>
        <ThemeProvider theme={theme}>
          {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
          {/* <CssBaseline /> */}

          <Component {...props} />
        </ThemeProvider>
      </StyledEngineProvider>
    )
  }
  return ComponentWrapper
}
export default withRoot
