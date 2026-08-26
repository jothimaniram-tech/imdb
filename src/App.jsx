import Home from './components/home'
import WatchList from './components/watchlist'
import NavBar from './components/navbar'
import NotFound from './components/notFound'
import MovieDetails from './components/movieDetails'
import Login from './components/login'
import Signup from './components/signup'
import Profile from './components/profile'
import ProtectedRoute from './components/protectedRoute'
import {Route,Routes} from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/watchlist' element={<ProtectedRoute><WatchList/></ProtectedRoute>}/>
        <Route path='/profile' element={<ProtectedRoute><Profile/></ProtectedRoute>}/>
        <Route path='/movie/:id' element={<MovieDetails/>}/>
        <Route path='*' element={<NotFound/>}/>
      </Routes>
    </>
  )
}

export default App
