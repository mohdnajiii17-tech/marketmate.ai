import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Landing from './pages/Landing'
import Login from './pages/Login'
import WorkspaceLayout from './components/WorkspaceLayout'
import BusinessHub from './pages/BusinessHub'
import ProductDetail from './pages/ProductDetail'
import AudienceStudio from './pages/AudienceStudio'
import CampaignPlanner from './pages/CampaignPlanner'
import PerformanceCoach from './pages/PerformanceCoach'

function ProtectedRoute({ children }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function PublicOnlyRoute({ children }) {
  const { user } = useApp()
  if (user) return <Navigate to="/app" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <Login />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/app"
        element={
          <ProtectedRoute>
            <WorkspaceLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<BusinessHub />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="studio" element={<AudienceStudio />} />
        <Route path="planner" element={<CampaignPlanner />} />
        <Route path="performance" element={<PerformanceCoach />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
