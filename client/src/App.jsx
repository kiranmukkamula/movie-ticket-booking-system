import React from 'react'
import {Route,Routes,useLocation} from 'react-router-dom'
import Home from './pages/Home'
import Movies from './pages/Movies'
import MovieDetails from './pages/MovieDetails'
import SeatLayout from './pages/SeatLayout'
import Mybookings from './pages/Mybookings'
import Favorite from './pages/Favorite'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toaster from 'react-hot-toast'
import Home_auth from './pages/auth/Home_auth'
import Login from './pages/auth/Login.jsx'
import EmailVerify from './pages/auth/EmailVerify'
import ResetPasssword from './pages/auth/ResetPasssword'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'


const App = () => {
  const isAdminRoute=useLocation().pathname.startsWith('/admin')

  const hideLayoutRoutes = ["/login", "/resetpassword", "/emailverify","/home_auth"];
  const location=useLocation();
  const shouldHideLayout = hideLayoutRoutes.includes(location.pathname.toLowerCase());

  return (
    <>
      <Toaster/>
      {!isAdminRoute && !shouldHideLayout && <Navbar/>}
      <ToastContainer/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/movies' element={<Movies/>} />
        <Route path='/movies/:id' element={<MovieDetails/>} />
        <Route path='/movies/:id/:date' element={<SeatLayout/>} />
        <Route path='/my-bookings' element={<Mybookings/>} />
        <Route path='/favorite' element={<Favorite/>} />
        <Route path='/home_auth' element={<Home_auth/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/emailverify' element={<EmailVerify/>} />
        <Route path='/resetpassword' element={<ResetPasssword/>} />

      </Routes>
       {!isAdminRoute && !shouldHideLayout && <Footer/>}
    </>
  )
}

export default App
