import { Link } from 'react-router-dom'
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
  const { title, poster_path, release_date, id, vote_average, overview } = movie
  const shortOverview = overview ? `${overview.slice(0, 100)}...` : ''

  return (
    <Card
      sx={{
        maxWidth: 345,
        minWidth: 345,
        maxHeight: 350,
        minHeight: 350,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <Link to={`/movie/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <CardActionArea>
          {poster_path ? (
            <CardMedia
              sx={{ height: 140, backgroundPosition: 'top' }}
              image={`https://image.tmdb.org/t/p/w500${poster_path}`}
              title={title}
            />
          ) : null}
          <CardContent>
            <Typography gutterBottom variant="h5" component="h2" noWrap>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="p">
              {shortOverview}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Link>
      <CardActions>
        <Link to={`/movie/${id}`} style={{ textDecoration: 'none' }}>
          <Button size="small" color="inherit">
            Learn More
          </Button>
        </Link>
        <Typography
          variant="body2"
          color="text.secondary"
          component="p"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          {vote_average}
          <StarRate fontSize="small" />
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          component="p"
          sx={{ display: 'flex', alignItems: 'center' }}
        >
          {release_date}
          <DateRange fontSize="small" />
        </Typography>
      </CardActions>
    </Card>
  )
}
