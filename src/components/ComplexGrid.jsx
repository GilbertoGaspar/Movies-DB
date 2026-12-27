import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import ButtonBase from '@mui/material/ButtonBase'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import StarRate from '@mui/icons-material/StarRate'
import DateRange from '@mui/icons-material/DateRange'
import PlayArrow from '@mui/icons-material/PlayArrow'
import CloseIcon from '@mui/icons-material/Close'

import CircularIndeterminate from './CircularIndeterminate'
import { YOUTUBE_API_KEY, TMDB_API_KEY } from '../utils/api'

function resetBodyBackground() {
  document.body.style.background = '#fff'
  document.body.style.backgroundImage = ''
  document.body.style.backgroundSize = ''
  document.body.style.backgroundPosition = ''
  document.body.style.backgroundRepeat = ''
  document.body.style.backgroundAttachment = ''
}

export default function ComplexGrid({ movieId }) {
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
          document.body.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url("https://image.tmdb.org/t/p/original${data.backdrop_path}")`
          document.body.style.backgroundSize = 'cover'
          document.body.style.backgroundPosition = 'center'
          document.body.style.backgroundRepeat = 'no-repeat'
          document.body.style.backgroundAttachment = 'fixed'
        } else {
          resetBodyBackground()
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
      resetBodyBackground()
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
    return (
      <Paper sx={{ p: 3, m: 'auto', maxWidth: 600, textAlign: 'center' }}>
        <Typography variant="h6">Error with your request! Please try again!</Typography>
      </Paper>
    )
  }
  if (loading || !movieData) {
    return <CircularIndeterminate />
  }

  const { title, overview, genres = [], vote_average, release_date, poster_path } = movieData
  const formattedRating =
    vote_average != null && !Number.isNaN(Number(vote_average))
      ? Number(vote_average).toFixed(1)
      : 'N/A'

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Paper
        elevation={4}
        sx={{
          p: { xs: 2, sm: 3 },
          m: 'auto',
          maxWidth: 880,
          borderRadius: 2,
          bgcolor: 'rgba(255, 255, 255, 0.96)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 3,
            alignItems: { xs: 'center', sm: 'flex-start' },
          }}
        >
          {poster_path ? (
            <Box
              sx={{
                width: { xs: '100%', sm: 280 },
                maxWidth: 320,
                flexShrink: 0,
              }}
            >
              <ButtonBase
                onClick={handleClickOpen}
                sx={{ width: '100%', display: 'block', borderRadius: 1.5, overflow: 'hidden' }}
              >
                <img
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: 6,
                  }}
                  alt={title}
                  src={`https://image.tmdb.org/t/p/w500${poster_path}`}
                />
              </ButtonBase>
            </Box>
          ) : null}

          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
            }}
          >
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: 2,
              }}
            >
              <Typography variant="h5" component="h1" fontWeight={700}>
                {title}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.25,
                  flexShrink: 0,
                  bgcolor: 'action.hover',
                  px: 1.25,
                  py: 0.5,
                  borderRadius: 1,
                }}
              >
                <Typography variant="subtitle1" fontWeight={700}>
                  {formattedRating}
                </Typography>
                <StarRate fontSize="small" sx={{ color: '#f5b50a' }} />
              </Box>
            </Box>

            {genres.length > 0 ? (
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {genres.map((genre) => (
                  <Chip key={genre.id || genre.name} label={genre.name} size="small" />
                ))}
              </Stack>
            ) : null}

            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.65 }}>
              {overview}
            </Typography>

            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap>
              <Button
                variant="contained"
                size="medium"
                startIcon={<PlayArrow />}
                onClick={handleClickOpen}
              >
                Watch Trailer
              </Button>
              {release_date ? (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
                >
                  <DateRange fontSize="small" /> {release_date}
                </Typography>
              ) : null}
            </Stack>
          </Box>
        </Box>
      </Paper>

      <Dialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        maxWidth="md"
        fullWidth
      >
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
            <Box sx={{ position: 'relative', width: '100%', pt: '56.25%' }}>
              <iframe
                title={title}
                src={`https://www.youtube.com/embed/${encodeURIComponent(trailerId)}`}
                frameBorder="0"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                }}
              />
            </Box>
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
