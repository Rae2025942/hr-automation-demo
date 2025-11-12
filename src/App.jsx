import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import AIAssistant from './pages/AIAssistant'
import WhatsAppAutomation from './pages/WhatsAppAutomation'
import SmartAlerts from './pages/SmartAlerts'
import HRDashboard from './pages/HRDashboard'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/ai-assistant" element={<AIAssistant />} />
        <Route path="/whatsapp" element={<WhatsAppAutomation />} />
        <Route path="/alerts" element={<SmartAlerts />} />
        <Route path="/dashboard" element={<HRDashboard />} />
      </Routes>
    </Router>
  )
}

export default App

