import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import ButtonBase from '@mui/material/ButtonBase'
import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import useMediaQuery from '@mui/material/useMediaQuery'
import StarRate from '@mui/icons-material/StarRate'
import DateRange from '@mui/icons-material/DateRange'
import CloseIcon from '@mui/icons-material/Close'

import CircularIndeterminate from './CircularIndeterminate'
import { YOUTUBE_API_KEY, TMDB_API_KEY } from '../utils/api'

export default function ComplexGrid({ movieId }) {
  const onMobileXsm = useMediaQuery('(min-width:500px)')
  const onMobileSm = useMediaQuery('(min-width:680px)')
  const [movieData, setMovieData] = useState(null)
  const [trailerId, setTrailerId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [open, setOpen] = useState(false)

  const handleClickOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(false)
    setTrailerId('')

    fetch(
      `https://api.themoviedb.org/3/movie/${encodeURIComponent(movieId)}?api_key=${encodeURIComponent(TMDB_API_KEY)}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`TMDB error: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setMovieData(data)
        setError(false)
        setLoading(false)
        if (data.backdrop_path) {
          document.body.style.background = `linear-gradient( rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5) ), url("https://image.tmdb.org/t/p/original${data.backdrop_path}")`
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(true)
          setLoading(false)
        }
      })

    return () => {
      controller.abort()
      document.body.style.background = '#fff'
    }
  }, [movieId])

  useEffect(() => {
    if (!open || !movieData?.title || !YOUTUBE_API_KEY) return
    const controller = new AbortController()

    fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(`${movieData.title} trailer`)}&key=${encodeURIComponent(YOUTUBE_API_KEY)}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`YouTube error: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        const videoId = data.items?.[0]?.id?.videoId || ''
        setTrailerId(videoId)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error(err)
        }
      })

    return () => controller.abort()
  }, [open, movieData])

  if (error) {
    return <h2>Error with your request! Please try again!</h2>
  }
  if (loading || !movieData) {
    return <CircularIndeterminate />
  }

  const { title, overview, genres = [], vote_average, release_date, poster_path } = movieData

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Paper sx={{ p: 2, m: 'auto', maxWidth: 600 }}>
        <Grid container wrap={onMobileXsm ? 'nowrap' : 'wrap'} spacing={2}>
          <Grid>
            <ButtonBase sx={{ width: 'auto', height: 'auto' }} onClick={handleClickOpen}>
              {poster_path ? (
                <img
                  style={{
                    margin: 'auto',
                    display: 'block',
                    maxWidth: '100%',
                    maxHeight: '100%',
                  }}
                  alt={title}
                  src={`https://image.tmdb.org/t/p/w500${poster_path}`}
                />
              ) : null}
            </ButtonBase>
          </Grid>
          <Grid size="grow" container>
            <Grid size="grow" container direction="column" spacing={2}>
              <Grid size="grow">
                <Typography gutterBottom variant="subtitle1" fontWeight={600}>
                  {title}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  {genres.map((genre) => genre.name).join(' ')}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {overview}
                </Typography>
              </Grid>
              <Grid container spacing={1} alignItems="center">
                <Grid>
                  <Button size="small" color="inherit" onClick={handleClickOpen}>
                    Trailer
                  </Button>
                </Grid>
                <Grid>
                  <Typography
                    variant="body2"
                    sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
                  >
                    <DateRange fontSize="small" /> {release_date}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid>
              <Typography variant="subtitle1" sx={{ display: 'flex', alignItems: 'center' }}>
                {vote_average}
                <StarRate fontSize="small" />
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
      <Dialog onClose={handleClose} aria-labelledby="customized-dialog-title" open={open}>
        <DialogTitle id="customized-dialog-title" sx={{ m: 0, p: 2, pr: 6 }}>
          {`${title} Trailer`}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {trailerId ? (
            <iframe
              title={title}
              width={onMobileSm ? '560' : '360'}
              height="315"
              src={`https://www.youtube.com/embed/${encodeURIComponent(trailerId)}`}
              frameBorder="0"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <Typography>Loading trailer...</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}
