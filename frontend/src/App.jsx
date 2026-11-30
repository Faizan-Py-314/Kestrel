import 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import { AuthProvider } from './contexts/AuthContext'
import Monitors from './pages/Monitors'
import Login from './pages/Login'
import Register from './pages/Register'
import MonitorDashboard from './pages/MonitorDashboard'
import Incidents from './pages/Incidents'

function App() {

  return (

    <AuthProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path='/' element={<Monitors/>} />
          <Route path='/monitor' element={<MonitorDashboard/>} />
          <Route path='/incidents' element={<Incidents/>} />
        </Route>

        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
      </Routes>
    </AuthProvider>
  )
}

export default App
