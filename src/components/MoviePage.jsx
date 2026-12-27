import { useParams } from 'react-router-dom'
import Container from '@mui/material/Container'
import Box from '@mui/material/Box'
import ComplexGrid from './ComplexGrid'

export default function MoviePage() {
  const { id } = useParams()

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: { xs: 2, sm: 5 }, mx: { xs: 0, sm: 2 } }}>
        <ComplexGrid movieId={id} />
      </Box>
    </Container>
  )
}
