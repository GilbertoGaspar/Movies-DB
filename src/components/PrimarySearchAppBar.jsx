import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { alpha } from '@mui/material/styles'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import InputBase from '@mui/material/InputBase'
import MenuItem from '@mui/material/MenuItem'
import Menu from '@mui/material/Menu'
import MenuIcon from '@mui/icons-material/Menu'
import SearchIcon from '@mui/icons-material/Search'

import { TMDB_API_KEY } from '../utils/api'

export default function PrimarySearchAppBar() {
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [suggestions, setSuggestions] = useState([])

  useEffect(() => {
    if (searchTerm.length < 3 || !TMDB_API_KEY) {
      setSuggestions([])
      return
    }
    const controller = new AbortController()

    fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchTerm)}&api_key=${encodeURIComponent(TMDB_API_KEY)}`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error(`TMDB search error: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        const results = Array.isArray(data.results)
          ? data.results.map(({ title, id }) => ({ title, id }))
          : []
        setSuggestions(results)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error(err)
        }
      })

    return () => controller.abort()
  }, [searchTerm])

  const isMenuOpen = Boolean(anchorEl)
  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget)
  const handleMenuClose = () => setAnchorEl(null)

  const menuId = 'primary-search-account-menu'

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="default">
        <Toolbar>
          <IconButton
            edge="start"
            sx={{ mr: 2 }}
            color="inherit"
            aria-label="open drawer"
            onClick={handleProfileMenuOpen}
          >
            <MenuIcon />
          </IconButton>
          <Link to="/" style={{ textDecoration: 'none', color: '#111' }}>
            <Typography
              variant="h6"
              noWrap
              sx={{ display: { xs: 'none', sm: 'block' } }}
            >
              Movies DB
            </Typography>
          </Link>
          <Box sx={{ flexGrow: 1 }} />
          <Box
            sx={(theme) => ({
              position: 'relative',
              borderRadius: theme.shape.borderRadius,
              backgroundColor: alpha(theme.palette.common.white, 0.15),
              '&:hover': {
                backgroundColor: alpha(theme.palette.common.white, 0.25),
              },
              mr: 2,
              ml: { xs: 0, sm: 3 },
              width: { xs: '100%', sm: 'auto' },
            })}
          >
            <Box
              sx={{
                width: 56,
                height: '100%',
                position: 'absolute',
                pointerEvents: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <SearchIcon />
            </Box>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (suggestions.length > 0) {
                  const firstId = suggestions[0].id
                  setSearchTerm('')
                  setSuggestions([])
                  navigate(`/movie/${firstId}`)
                }
              }}
            >
              <InputBase
                placeholder="Search…"
                inputProps={{ 'aria-label': 'search' }}
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                sx={{
                  color: 'inherit',
                  '& .MuiInputBase-input': {
                    py: 1,
                    pr: 1,
                    pl: 7,
                    width: { xs: '100%', md: 200 },
                  },
                }}
              />
            </form>

            {suggestions.length > 0 && searchTerm !== '' ? (
              <Box>
                {suggestions.slice(0, 5).map((suggestion) => (
                  <Link
                    onClick={() => {
                      setSearchTerm('')
                      setSuggestions([])
                    }}
                    style={{ textDecoration: 'none', color: '#888' }}
                    key={suggestion.id}
                    to={`/movie/${suggestion.id}`}
                  >
                    <Box
                      sx={{
                        py: 0.5,
                        pr: 1,
                        pl: 7,
                        cursor: 'pointer',
                        width: { xs: '100%', md: 200 },
                        '&:hover': { color: '#333' },
                      }}
                    >
                      {suggestion.title}
                    </Box>
                  </Link>
                ))}
              </Box>
            ) : null}
          </Box>
        </Toolbar>
      </AppBar>
      <Menu
        anchorEl={anchorEl}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        id={menuId}
        keepMounted
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={isMenuOpen}
        onClose={handleMenuClose}
      >
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <MenuItem onClick={handleMenuClose}>Home</MenuItem>
        </Link>
      </Menu>
    </Box>
  )
}
