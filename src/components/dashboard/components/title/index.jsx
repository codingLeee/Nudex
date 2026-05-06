import { Typography, Stack } from '@mui/material'

export default function Title({ className, children, title }) {
  return (
    <Stack
      direction="row"
      alignItems={'center'}
      justifyContent={'space-between'}
      spacing={2}
      sx={{
        marginTop: 4,
        marginBottom: 2,
      }}
      className={`${className ? className : ''}`}
    >
      <Typography
        fontSize={{ xs: 20, md: 28 }}
        fontWeight={700}
        color="text.primary"
        sx={{
          lineHeight: 1.2,
        }}
      >
        {title}
      </Typography>
      {children}
    </Stack>
  )
}
