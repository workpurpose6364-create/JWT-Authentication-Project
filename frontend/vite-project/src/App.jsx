import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Signup from './pages/Signup'
import Otp from './pages/Otp'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Home from './pages/Home'

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path='/' element={<Signup />} />
        <Route path='/otp' element={<Otp />} />
        <Route path='/login' element={<Login />} />
        <Route path='/forgot' element={<ForgotPassword />} />
        <Route path='/reset' element={<ResetPassword />} />
        <Route path='/home' element={<Home />} />

      </Routes>

    </BrowserRouter>
  )
}

export default App