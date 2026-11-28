import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

function MainLayout() {
  return (
    <div className="flex w-screen h-screen">
      <Sidebar />
      <div className="w-full bg-[#0A0A0A] text-white">
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout