import { useEffect } from 'react'
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import './App.css'

import PrimarySearchAppBar from './components/PrimarySearchAppBar'
import Home from './components/Home'
import MoviePage from './components/MoviePage'

const theme = createTheme()

function AppContent() {
  const location = useLocation()

  useEffect(() => {
    if (!location.pathname.startsWith('/movie/')) {
      document.body.style.background = '#fff'
    }
  }, [location.pathname])

  return (
    <>
      <PrimarySearchAppBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MoviePage />} />
        <Route
          path="*"
          element={<h2 style={{ textAlign: 'center' }}>404 Page not found!</h2>}
        />
      </Routes>
    </>
  )
}

function App() {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppContent />
      </ThemeProvider>
    </Router>
  )
}

export default App
