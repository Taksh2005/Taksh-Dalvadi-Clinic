import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Login from './pages/Login.jsx'
import { AuthProvider } from './components/authContext.jsx'
import Navbar from './components/Navbar.jsx'
import UserListPage from './pages/admin/UserListPage.jsx'
import AddUser from './pages/admin/AddUser.jsx'



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <AuthProvider>
    {<Navbar />}
    <Routes>
      <Route path='/' element={<App/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/users' element={<UserListPage/>}/>
      <Route path='/add-user' element={<AddUser/>}/>
    </Routes>
  </AuthProvider>
    
  </BrowserRouter>,
)
