import { Stack, Button, Box, Typography, Divider } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import SaveIcon from '@mui/icons-material/Save'

import GridInput from '@/components/trade/components/grid/GridInput'

function Components() {
  return (
    <Box sx={{ p: 10 }}>
      <Stack direction="column" spacing={2}>
        <Typography variant="h2">MUI Buttons</Typography>
        <Typography variant="h5">
          Huge Buttons (height: 52px, fontSize: 18px, fontWeight: 700)
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" size="huge">
            Contained Button
          </Button>
          <Button variant="outlined" size="huge">
            Outlined Button
          </Button>
          <Button variant="text" size="huge">
            Text Button
          </Button>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Button variant="contained-rounded" size="huge">
            Contained Rounded Button
          </Button>
          <Button variant="outlined-rounded" size="huge">
            Outlined Rounded Button
          </Button>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" color="secondary" size="huge">
            Contained Secondary Button
          </Button>
          <Button variant="outlined" color="secondary" size="huge">
            Outlined Secondary Button
          </Button>
        </Stack>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" color="light" size="huge">
            Contained Light Button
          </Button>
          <Button variant="outlined" color="light" size="huge">
            Outlined Light Button
          </Button>
        </Stack>
        <Stack direction="column" spacing={2}>
          <code>{`<Button variant="contained" size="huge">Contained Button</Button>`}</code>
          <code>{`<Button variant="outlined" size="huge">Outlined Button</Button>`}</code>
          <code>{`<Button variant="text" size="huge">Text Button</Button>`}</code>
          <code>{`<Button variant="contained-rounded" size="huge">Contained Rounded Button</Button>`}</code>
          <code>{`<Button variant="outlined-rounded" size="huge">Outlined Rounded Button</Button>`}</code>
          <code>{`<Button variant="contained" color="secondary" size="huge">Contained Secondary Button</Button>`}</code>
          <code>{`<Button variant="outlined" color="secondary" size="huge">Outlined Secondary Button</Button>`}</code>
        </Stack>
        <Typography variant="h5">
          Large Buttons (height: 44px, fontSize: 16px, fontWeight: 700)
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" size="large">
            Contained Button
          </Button>
          <Button variant="outlined" size="large">
            Outlined Button
          </Button>
          <Button variant="text" size="large">
            Text Button
          </Button>
        </Stack>
        <Typography variant="h5">
          Medium Buttons (height: 36px, fontSize: 14px, fontWeight: 500)
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" size="medium">
            Contained Button
          </Button>
          <Button variant="outlined" size="medium">
            Outlined Button
          </Button>
          <Button variant="text" size="medium">
            Text Button
          </Button>
        </Stack>
        <Typography variant="h5">
          Small Buttons (height: 28px, fontSize: 14px, fontWeight: 500)
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" size="small">
            Contained Button
          </Button>
          <Button variant="outlined" size="small">
            Outlined Button
          </Button>
          <Button variant="text" size="small">
            Text Button
          </Button>
        </Stack>
        <Typography variant="h5">Disabled Buttons</Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" disabled>
            Contained Button
          </Button>
          <Button variant="outlined" disabled>
            Outlined Button
          </Button>
          <Button variant="text" disabled>
            Text Button
          </Button>
        </Stack>
        <Typography variant="h5">Loading Button</Typography>
        <Stack direction="row" spacing={2}>
          <LoadingButton variant="contained" loading>
            Contained Loading Button
          </LoadingButton>
          <LoadingButton
            variant="contained"
            loading
            loadingPosition="start"
            startIcon={<SaveIcon />}
          >
            Contained Loading Button
          </LoadingButton>
          <LoadingButton variant="outlined" loading>
            Outlined Loading Button
          </LoadingButton>
          <LoadingButton
            variant="outlined"
            loading
            loadingPosition="start"
            startIcon={<SaveIcon />}
          >
            Outlined Loading Button
          </LoadingButton>
        </Stack>

        <Divider />

        <Typography variant="h2">MUI OutlinedInput</Typography>
        <Stack direction="row" spacing={2}>
          <GridInput
            startLabel="Lowest Price"
            endLabel="USDT"
            placeholder="optional"
            startTooltip="Lowest Price: Arbitrage profits can be generated when the trading pair fluctuates between the [Lowest Price] and [Highest Price]; if it exceeds the highest price or falls below the lowest price, no arbitrage profits can be generated. If the grid price exceeds the maximum allowed deviation, no orders will be placed until the grid price is within the maximum allowed deviation. "
            tooltipMinWidth="390px"
          />
          <GridInput
            startLabel="Lowest Price"
            endLabel="USDT"
            placeholder="optional"
            error
            helpertext="Helper Text"
            startTooltip="Lowest Price: Arbitrage profits can be generated when the trading pair fluctuates between the [Lowest Price] and [Highest Price]; if it exceeds the highest price or falls below the lowest price, no arbitrage profits can be generated. If the grid price exceeds the maximum allowed deviation, no orders will be placed until the grid price is within the maximum allowed deviation. "
            endTooltip="USDT"
          />
        </Stack>
      </Stack>
    </Box>
  )
}

export default Components
