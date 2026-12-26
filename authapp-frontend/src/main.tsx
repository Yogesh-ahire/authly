import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import App from './App.tsx'
import Login from './pages/Login.tsx'
import Signup from './pages/Signup.tsx'
import Services from './pages/Services.tsx'
import About from './pages/About.tsx'
import RootLayout from './pages/RootLayout.tsx'
import UserLayout from './pages/users/UserLayout.tsx'
import UserHome from './pages/users/UserHome.tsx'
import UserProfile from './pages/users/UserProfile.tsx'
import OAuthSuccess from './pages/OAuth2Success.tsx'
import OAuthFailure from './pages/OAuth2Failur.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<App/>}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/signup" element={<Signup />}></Route>
          <Route path="/services" element={<Services />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/dashboard" element={<UserLayout />}>
            <Route index element={<UserHome />}></Route>
            <Route path="profile" element={<UserProfile />}></Route>
          </Route>
        </Route>
        <Route path='/auth/success' element={<OAuthSuccess/>}></Route>
        <Route path='/auth/failure' element={<OAuthFailure/>}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
