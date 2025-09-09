import { motion } from 'framer-motion'
import { Button, Avatar, Divider } from '@nextui-org/react'
import { useNavigate, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  MessageSquare, 
  BarChart3, 
  Brain, 
  QrCode, 
  MessageCircle, 
  FileText, 
  Bell, 
  Shield, 
  Settings,
  Users,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Award
} from 'lucide-react'
import { useState } from 'react'

interface SidebarProps {
  userType: 'dealer' | 'customer'
}

function Sidebar({ userType }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const dealerMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dealer/dashboard' },
    { icon: MessageSquare, label: 'Feedback', path: '/dealer/feedback', count: 12 },
    { icon: BarChart3, label: 'Analytics', path: '/dealer/analytics' },
    { icon: Brain, label: 'AI Insights', path: '/dealer/ai-insights', badge: 'New' },
    { icon: Users, label: 'Users', path: '/dealer/users' },
    { icon: QrCode, label: 'QR Codes', path: '/dealer/qr-codes', count: 3 },
    { icon: MessageCircle, label: 'Comments', path: '/dealer/comments' },
    { icon: FileText, label: 'Surveys', path: '/dealer/surveys' },
    { icon: FileText, label: 'Reports', path: '/dealer/reports' },
    { icon: Bell, label: 'Notifications', path: '/dealer/notifications', count: 3 },
    { icon: Shield, label: 'Security', path: '/dealer/security' },
    { icon: Settings, label: 'Settings', path: '/dealer/settings' }
  ]

  const customerMenuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/customer/dashboard' },
    { icon: MessageSquare, label: 'My Feedback', path: '/customer/feedback' },
    { icon: Trophy, label: 'Rozetler', path: '/customer/badges', badge: 'New' },
    { icon: Award, label: 'Liderlik Tablosu', path: '/customer/leaderboard' },
    { icon: BarChart3, label: 'Analytics', path: '/customer/analytics' },
    { icon: QrCode, label: 'QR Scanner', path: '/customer/scanner' },
    { icon: Bell, label: 'Notifications', path: '/customer/notifications' },
    { icon: Settings, label: 'Settings', path: '/customer/settings' }
  ]

  const menuItems = userType === 'dealer' ? dealerMenuItems : customerMenuItems

  const handleNavigation = (path: string) => {
    navigate(path)
  }

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className={`${isCollapsed ? 'w-20' : 'w-64'} h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-all duration-300`}
    >
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  QRATEX
                </h2>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {userType === 'dealer' ? 'Admin Panel' : 'Customer Portal'}
                </p>
              </div>
            </div>
          )}
          
          <Button
            isIconOnly
            variant="light"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-gray-500 hover:text-gray-700"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* User Profile */}
      {!isCollapsed && (
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Avatar
              src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
              className="w-12 h-12"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {userType === 'dealer' ? 'Sarah Johnson' : 'Ahmet Yılmaz'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {userType === 'dealer' ? 'Admin' : 'Gold Member'}
              </p>
            </div>
          </div>
          
          {userType === 'dealer' && (
            <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Total Points</span>
                <span className="text-lg font-bold text-purple-600">2,840</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path
          
          return (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Button
                variant={isActive ? "flat" : "light"}
                className={`w-full justify-start h-12 ${
                  isActive 
                    ? 'bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800'
                } ${isCollapsed ? 'px-3' : 'px-4'}`}
                startContent={
                  <item.icon className={`${isCollapsed ? 'w-5 h-5' : 'w-4 h-4'} ${isActive ? 'text-purple-600' : ''}`} />
                }
                onClick={() => handleNavigation(item.path)}
              >
                {!isCollapsed && (
                  <div className="flex items-center justify-between w-full">
                    <span className="text-sm font-medium">{item.label}</span>
                    <div className="flex items-center space-x-2">
                      {item.badge && (
                        <span className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                          {item.badge}
                        </span>
                      )}
                      {item.count && (
                        <span className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-full">
                          {item.count}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </Button>
            </motion.div>
          )
        })}
      </nav>

      {/* AI Engine Status (for dealer) */}
      {userType === 'dealer' && !isCollapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">AI Engine</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Active</p>
              </div>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
              Processing 1,047 feedback items
            </p>
          </div>
        </div>
      )}

      {/* Logout */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <Button
          variant="light"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
          startContent={<LogOut className="w-4 h-4" />}
          onClick={handleLogout}
        >
          {!isCollapsed && <span className="text-sm font-medium">Çıkış Yap</span>}
        </Button>
      </div>
    </motion.div>
  )
}

export default Sidebar
