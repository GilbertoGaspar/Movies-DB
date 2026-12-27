import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'

export default function CircularIndeterminate() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
      <CircularProgress sx={{ m: 2 }} color="inherit" />
    </Box>
  )
}
