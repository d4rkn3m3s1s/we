import { Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import DealerLogin from './pages/auth/DealerLogin'
import CustomerLogin from './pages/auth/CustomerLogin'
import DealerRegister from './pages/auth/DealerRegister'
import CustomerRegister from './pages/auth/CustomerRegister'
import DealerDashboard from './pages/dashboard/DealerDashboard'
import CustomerDashboard from './pages/dashboard/CustomerDashboard'
import FeedbackPage from './pages/dealer/FeedbackPage'
import AnalyticsPage from './pages/dealer/AnalyticsPage'
import AIInsightsPage from './pages/dealer/AIInsightsPage'
import BadgesPage from './pages/badges/BadgesPage'
import LeaderboardPage from './pages/badges/LeaderboardPage'
import CustomerFeedbackPage from './pages/customer/FeedbackPage'
import CustomerAnalyticsPage from './pages/customer/AnalyticsPage'
import CustomerScannerPage from './pages/customer/ScannerPage'
import CustomerNotificationsPage from './pages/customer/NotificationsPage'
import CustomerSettingsPage from './pages/customer/SettingsPage'
import PricingPage from './pages/PricingPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/dealer/login" element={<DealerLogin />} />
        <Route path="/dealer/register" element={<DealerRegister />} />
        <Route path="/dealer/dashboard" element={<DealerDashboard />} />
        <Route path="/dealer/feedback" element={<FeedbackPage />} />
        <Route path="/dealer/analytics" element={<AnalyticsPage />} />
        <Route path="/dealer/ai-insights" element={<AIInsightsPage />} />
        <Route path="/customer/login" element={<CustomerLogin />} />
        <Route path="/customer/register" element={<CustomerRegister />} />
        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
        <Route path="/customer/feedback" element={<CustomerFeedbackPage />} />
        <Route path="/customer/analytics" element={<CustomerAnalyticsPage />} />
        <Route path="/customer/scanner" element={<CustomerScannerPage />} />
        <Route path="/customer/notifications" element={<CustomerNotificationsPage />} />
        <Route path="/customer/settings" element={<CustomerSettingsPage />} />
        <Route path="/customer/badges" element={<BadgesPage />} />
        <Route path="/customer/leaderboard" element={<LeaderboardPage />} />
      </Routes>
    </div>
  )
}

export default App
