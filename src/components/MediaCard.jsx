import { Link } from 'react-router-dom'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import StarRate from '@mui/icons-material/StarRate'
import DateRange from '@mui/icons-material/DateRange'

export default function MediaCard({ movie }) {
  const { title, backdrop_path, poster_path, release_date, id, vote_average, overview } = movie
  const imagePath = backdrop_path || poster_path
  const shortOverview = overview
    ? overview.length > 110
      ? `${overview.slice(0, 110).trim()}...`
      : overview
    : ''
  const formattedRating =
    vote_average != null && !Number.isNaN(Number(vote_average))
      ? Number(vote_average).toFixed(1)
      : 'N/A'

  return (
    <Card
      sx={{
        width: { xs: '100%', sm: 345 },
        maxWidth: 345,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Link to={`/movie/${id}`} style={{ textDecoration: 'none', color: 'inherit', flexGrow: 1 }}>
        <CardActionArea sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
          {imagePath ? (
            <CardMedia
              sx={{
                height: 180,
                backgroundPosition: backdrop_path ? 'center' : 'top',
              }}
              image={`https://image.tmdb.org/t/p/w500${imagePath}`}
              title={title}
            />
          ) : (
            <Box
              sx={{
                height: 180,
                bgcolor: 'grey.200',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'text.secondary',
              }}
            >
              No image
            </Box>
          )}
          <CardContent sx={{ flexGrow: 1 }}>
            <Typography gutterBottom variant="h6" component="h2" noWrap fontWeight={600}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="p">
              {shortOverview}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Link>
      <CardActions sx={{ px: 2, pb: 1.5, justifyContent: 'space-between' }}>
        <Link to={`/movie/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <Button size="small" color="inherit">
            Learn More
          </Button>
        </Link>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            component="span"
            sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}
          >
            {formattedRating}
            <StarRate fontSize="small" sx={{ color: '#f5b50a' }} />
          </Typography>
          {release_date ? (
            <Typography
              variant="body2"
              color="text.secondary"
              component="span"
              sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}
            >
              {release_date}
              <DateRange fontSize="small" />
            </Typography>
          ) : null}
        </Box>
      </CardActions>
    </Card>
  )
}
