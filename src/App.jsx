import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Menu from './Pages/Menu'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Order from './Pages/Order'
import CheckOut from './Pages/CheckOut'
import Login from './Pages/Login'
import Register from './Pages/Register'

const App = () => {
  return (
    <div>

      <Navbar/>

<Routes>


<Route path='/' element={<Home/>} />
<Route path='/menu' element={<Menu/>} />
<Route path='/about' element={<About/>} />
<Route path='/contact' element={<Contact/>} />
<Route path='/order' element={<Order/>} />
<Route path='/checkout' element={<CheckOut/>} />
<Route path='/login' element= {<Login/>}/>
<Route path='/register' element={<Register/>} />

</Routes>

<Footer/>

    </div>
  )
}

export default App