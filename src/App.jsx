import { Route, Routes } from 'react-router-dom'
import { ToastProvider } from './context/ToastContext'
import AppShell from './layouts/AppShell'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import ItemDetail from './pages/ItemDetail'
import Login from './pages/Login'
import ReportItem from './pages/ReportItem'

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<AppShell />}>
          <Route index element={<Home />} />
          <Route path="report" element={<ReportItem />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="item/:id" element={<ItemDetail />} />
        </Route>
      </Routes>
    </ToastProvider>
  )
}