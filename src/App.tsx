import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import Daily from './pages/Daily'
import Endless from './pages/Endless'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="daily" element={<Daily />} />
        <Route path="endless" element={<Endless />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
