import { Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import IdeasPage from './pages/IdeasPage'
import MyProjects from './pages/MyProjects'

export default function App() {
  return (
    <Routes>
<Route path="/" element={<LoginPage />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/ideas" element={<IdeasPage />} />
<Route path="*" element={<Navigate to="/" />} />
<Route path="/projects" element={<MyProjects />} />
    </Routes>
  )
}