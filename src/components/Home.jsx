import { useEffect, useState } from 'react'
import Grid from '@mui/material/Grid'
import MediaCard from './MediaCard'
import { TMDB_API_KEY } from '../utils/api'

export function shuffle(array) {
  const copy = [...array]
  let currentIndex = copy.length

  while (currentIndex !== 0) {
    const randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex -= 1
    const temp = copy[currentIndex]
    copy[currentIndex] = copy[randomIndex]
    copy[randomIndex] = temp
  }

  return copy
}

export default function Home() {
  const [topMovies, setTopMovies] = useState([])

  useEffect(() => {
    if (!TMDB_API_KEY) return
    const controller = new AbortController()

    fetch(
      `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${encodeURIComponent(TMDB_API_KEY)}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`TMDB error: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (Array.isArray(data.results)) {
          setTopMovies(shuffle(data.results))
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error(err)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <Grid
      sx={{ mt: 2, mb: 4, px: 2 }}
      container
      spacing={2.5}
      justifyContent="center"
      alignItems="stretch"
      direction="row"
    >
      {topMovies.slice(0, 10).map((movie) => (
        <Grid key={movie.id} sx={{ display: 'flex' }}>
          <MediaCard movie={movie} />
        </Grid>
      ))}
    </Grid>
  )
}
