import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import InputBase from '@mui/material/InputBase'
import InputAdornment from '@mui/material/InputAdornment'
import MenuItem from '@mui/material/MenuItem'
import Menu from '@mui/material/Menu'
import MenuIcon from '@mui/icons-material/Menu'
import SearchIcon from '@mui/icons-material/Search'

import { TMDB_API_KEY } from '../utils/api'

export default function PrimarySearchAppBar() {
  const navigate = useNavigate()
  const searchContainerRef = useRef(null)
  const [anchorEl, setAnchorEl] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (searchTerm.trim().length < 3 || !TMDB_API_KEY) {
      setSuggestions([])
      return
    }
    const controller = new AbortController()

    fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(searchTerm.trim())}&api_key=${encodeURIComponent(TMDB_API_KEY)}`,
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
        setDropdownOpen(true)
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
      <AppBar position="static" color="default" elevation={2}>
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
              sx={{ display: { xs: 'none', sm: 'block' }, fontWeight: 600 }}
            >
              Movies DB
            </Typography>
          </Link>
          <Box sx={{ flexGrow: 1 }} />
          <Box
            ref={searchContainerRef}
            sx={{
              position: 'relative',
              borderRadius: 1,
              backgroundColor: 'rgba(0, 0, 0, 0.06)',
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.1)',
              },
              mr: { xs: 0, sm: 2 },
              ml: { xs: 1, sm: 3 },
              width: { xs: '100%', sm: 260, md: 300 },
            }}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (suggestions.length > 0) {
                  const firstId = suggestions[0].id
                  setSearchTerm('')
                  setSuggestions([])
                  setDropdownOpen(false)
                  navigate(`/movie/${firstId}`)
                }
              }}
            >
              <InputBase
                placeholder="Search movies…"
                inputProps={{ 'aria-label': 'search' }}
                value={searchTerm}
                onFocus={() => {
                  if (suggestions.length > 0) setDropdownOpen(true)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setDropdownOpen(false)
                }}
                onChange={(e) => setSearchTerm(e.target.value)}
                startAdornment={
                  <InputAdornment position="start" sx={{ pl: 1.5, color: 'text.secondary' }}>
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                }
                sx={{
                  color: 'inherit',
                  width: '100%',
                  '& .MuiInputBase-input': {
                    py: 1,
                    pr: 1.5,
                    pl: 0.5,
                    width: '100%',
                  },
                }}
              />
            </form>

            {dropdownOpen && suggestions.length > 0 && searchTerm.trim() !== '' ? (
              <Paper
                elevation={4}
                sx={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  right: 0,
                  zIndex: 1300,
                  mt: 0.5,
                  borderRadius: 1,
                  overflow: 'hidden',
                  bgcolor: 'background.paper',
                }}
              >
                {suggestions.slice(0, 5).map((suggestion) => (
                  <Link
                    onClick={() => {
                      setSearchTerm('')
                      setSuggestions([])
                      setDropdownOpen(false)
                    }}
                    style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                    key={suggestion.id}
                    to={`/movie/${suggestion.id}`}
                  >
                    <Box
                      sx={{
                        px: 2,
                        py: 1,
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        color: 'text.primary',
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                    >
                      {suggestion.title}
                    </Box>
                  </Link>
                ))}
              </Paper>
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
