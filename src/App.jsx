
import './App.css'
import { Routes, Route } from 'react-router-dom'
import MoviesList from './pages/MoviesList'
import MovieDetails from './pages/MovieDetails'
import Search from './pages/Search'
import NavigationBar from './components/navigationBar/NavigationBar'

function App() {

  return (
    <div>
      <NavigationBar />
    <main>
      <Routes>
        <Route path="/" element={<MoviesList />} />
        <Route path="/search" element={<Search/>} />
        <Route path="/details/:id" element={<MovieDetails />} />
      </Routes>
    </main>
    </div>
  )
}

export default App
