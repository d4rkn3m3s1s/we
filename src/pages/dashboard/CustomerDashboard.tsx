import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Card, CardBody, Button, Chip } from '@nextui-org/react'
import { useBadgeSystem } from '../../hooks/useBadgeSystem'
import { useToast } from '../../contexts/ToastContext'
import BadgeCard from '../../components/badges/BadgeCard'
import BadgeUnlockAnimation from '../../components/badges/BadgeUnlockAnimation'
import ExportButton from '../../components/ui/ExportButton'
import { 
  MessageSquare, 
  Star, 
  TrendingUp, 
  QrCode, 
  Award, 
  Clock,
  CheckCircle,
  Plus,
  ExternalLink,
  Trophy,
  Zap,
  BarChart3,
  MessageCircle,
  Settings
} from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import StatCard from '../../components/ui/StatCard'
import GradientCard from '../../components/ui/GradientCard'

function CustomerDashboard() {
  const navigate = useNavigate()
  const { userBadges, userStats, notifications, isLoading } = useBadgeSystem('current-user')
  const { showToast } = useToast()
  const [selectedBadge, setSelectedBadge] = useState<any>(null)
  const [showUnlockAnimation, setShowUnlockAnimation] = useState(false)
  
  const stats = [
    {
      title: 'Total Feedback',
      value: '47',
      change: 'No monthly goal',
      changeType: 'neutral' as const,
      icon: MessageSquare,
      gradient: 'primary' as const
    },
    {
      title: 'Response Rate',
      value: '89%',
      change: 'Excellent performance',
      changeType: 'positive' as const,
      icon: TrendingUp,
      gradient: 'success' as const
    },
    {
      title: 'Avg. Rating',
      value: '4.6',
      change: '',
      changeType: 'neutral' as const,
      icon: Star,
      gradient: 'tertiary' as const
    },
    {
      title: 'Active QR Codes',
      value: '3',
      change: 'Create New',
      changeType: 'neutral' as const,
      icon: QrCode,
      gradient: 'secondary' as const
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'Product Review Submitted',
      description: 'Customer Service',
      time: '2 hours ago',
      points: '+50 pts',
      status: 'completed',
      icon: 'P',
      iconBg: 'bg-purple-100 text-purple-600',
      rating: 5
    },
    {
      id: 2,
      type: 'Customer Experience Survey',
      description: 'Delivery',
      time: '1 day ago',
      points: '+75 pts',
      status: 'completed',
      icon: 'U',
      iconBg: 'bg-blue-100 text-blue-600',
      rating: 4
    },
    {
      id: 3,
      type: 'Service Rating',
      description: 'Product Quality',
      time: '3 days ago',
      points: '+25 pts',
      status: 'completed',
      icon: 'S',
      iconBg: 'bg-green-100 text-green-600',
      rating: 5
    },
    {
      id: 4,
      type: 'Feature Request',
      description: 'In-progress',
      time: '1 week ago',
      points: '',
      status: 'pending',
      icon: 'F',
      iconBg: 'bg-orange-100 text-orange-600',
      rating: null
    }
  ]

  const feedbackHistory = [
    {
      id: 1,
      title: 'Amazing customer service experience',
      category: 'Customer Service',
      date: 'Dec 15, 2024',
      rating: 5,
      status: 'reviewed',
      impact: 'high'
    },
    {
      id: 2,
      title: 'Product quality could be improved',
      category: 'Product Quality',
      date: 'Dec 14, 2024',
      rating: 3,
      status: 'in-progress',
      impact: 'medium'
    },
    {
      id: 3,
      title: 'Fast delivery and great packaging',
      category: 'Delivery',
      date: 'Dec 5, 2024',
      rating: 5,
      status: 'resolved',
      impact: 'high'
    }
  ]

  // Achievements data removed - using badge system instead

  const quickActions = [
    {
      title: 'Generate QR',
      description: 'Create feedback QR codes',
      icon: QrCode,
      action: 'Generate QR',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'New Feedback',
      description: 'Submit new feedback',
      icon: MessageSquare,
      action: 'New Feedback',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'View Reports',
      description: 'Analytics & insights',
      icon: BarChart3,
      action: 'View Reports',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Settings',
      description: 'Account preferences',
      icon: Settings,
      action: 'Settings',
      gradient: 'from-orange-500 to-red-500'
    }
  ]

  // Export data
  const exportData = {
    headers: ['Metric', 'Value', 'Description'],
    rows: [
      ['Total Feedback', '47', 'Total number of feedback submitted'],
      ['Response Rate', '89%', 'Percentage of responses received'],
      ['Average Rating', '4.2', 'Average rating given'],
      ['Active QR Codes', '12', 'Number of active QR codes'],
      ['Badge Count', userBadges.length.toString(), 'Total badges earned'],
      ['Total Points', (userStats?.totalPoints || 0).toString(), 'Total points accumulated']
    ],
    filename: 'customer-dashboard-stats'
  }

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'Generate QR':
        navigate('/customer/scanner')
        showToast({
          type: 'info',
          title: 'QR Tarayıcı',
          message: 'QR kod tarayıcısına yönlendiriliyorsunuz'
        })
        break
      case 'New Feedback':
        navigate('/customer/feedback')
        showToast({
          type: 'success',
          title: 'Geri Bildirim',
          message: 'Geri bildirim sayfasına yönlendiriliyorsunuz'
        })
        break
      case 'View Reports':
        navigate('/customer/analytics')
        showToast({
          type: 'info',
          title: 'Analitikler',
          message: 'Analitik sayfasına yönlendiriliyorsunuz'
        })
        break
      case 'Settings':
        navigate('/customer/settings')
        showToast({
          type: 'info',
          title: 'Ayarlar',
          message: 'Ayarlar sayfasına yönlendiriliyorsunuz'
        })
        break
      default:
        showToast({
          type: 'warning',
          title: 'Bilinmeyen İşlem',
          message: 'Bu işlem henüz desteklenmiyor'
        })
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Dashboard" 
          subtitle="Welcome back to QRATEX Customer Portal"
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Welcome Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GradientCard gradient="secondary" className="mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600 dark:to-gray-700 rounded-full flex items-center justify-center">
                        <span className="text-2xl">👤</span>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                        <span className="text-xs">⭐</span>
                      </div>
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Welcome back, Sarah!
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400">
                        Your feedback journey continues
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                          <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">Gold Member</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                          <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">10 day streak</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Points</p>
                    <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      2,840
                    </p>
                    <div className="flex gap-2 mt-2">
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                        endContent={<Plus className="w-4 h-4" />}
                        onClick={() => handleQuickAction('New Feedback')}
                      >
                        New Feedback
                      </Button>
                      <ExportButton 
                        data={exportData}
                        variant="bordered"
                        size="sm"
                      />
                    </div>
                  </div>
                </div>
              </GradientCard>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Total Feedback Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <Card className="bg-white dark:bg-gray-800 shadow-sm border-0 h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-purple-600" />
                      </div>
                      <Chip size="sm" color="secondary" variant="flat">+5%</Chip>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white">47</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Total Feedback</p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">No monthly goal</p>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Response Rate Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Card className="bg-white dark:bg-gray-800 shadow-sm border-0 h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-cyan-600" />
                      </div>
                      <Chip size="sm" color="success" variant="flat">+8%</Chip>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white">89%</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Response Rate</p>
                      <p className="text-xs text-green-600">Excellent performance</p>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Average Rating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="bg-white dark:bg-gray-800 shadow-sm border-0 h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl flex items-center justify-center">
                        <Star className="w-6 h-6 text-yellow-600" />
                      </div>
                      <Chip size="sm" className="bg-yellow-100 text-yellow-800">Excellent</Chip>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white">4.6</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Avg Rating</p>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < 4 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                        ))}
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Active QR Codes Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card className="bg-white dark:bg-gray-800 shadow-sm border-0 h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                        <QrCode className="w-6 h-6 text-blue-600" />
                      </div>
                      <Button size="sm" variant="light" className="text-blue-600 p-1 min-w-0">
                        + Create New
                      </Button>
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-3xl font-bold text-gray-900 dark:text-white">3</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Active QR Codes</p>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-2"
              >
                <Card className="h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                          <Clock className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Recent Activity
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Your latest feedback interactions
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="light" className="text-blue-600">
                        View All
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <motion.div
                          key={activity.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center space-x-4 p-4 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${activity.iconBg}`}>
                            {activity.icon}
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {activity.type}
                              </p>
                              <Chip 
                                size="sm" 
                                color={activity.status === 'completed' ? 'success' : 'warning'}
                                variant="flat"
                                className="text-xs"
                              >
                                {activity.status}
                              </Chip>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                              {activity.time} • {activity.points}
                            </p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Quick Actions */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card className="h-full">
                  <CardBody className="p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Quick Actions
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Frequently used features
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {quickActions.map((action, index) => (
                        <motion.div
                          key={action.title}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="cursor-pointer"
                        >
                          <Card className="h-full hover:shadow-lg transition-shadow">
                            <CardBody className="p-4 text-center">
                              <div className={`w-12 h-12 bg-gradient-to-br ${action.gradient} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                                <action.icon className="w-6 h-6 text-white" />
                              </div>
                              <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-1">
                                {action.title}
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                                {action.description}
                              </p>
                              <Button
                                size="sm"
                                variant="bordered"
                                className="w-full text-xs"
                                endContent={<ExternalLink className="w-3 h-3" />}
                              >
                                {action.action}
                              </Button>
                            </CardBody>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            </div>

            {/* Bottom Section */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Feedback History */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card>
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                          <MessageCircle className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Feedback History
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Your recent submissions
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="light" className="text-green-600">
                        View All
                      </Button>
                    </div>

                    <div className="space-y-4">
                      {feedbackHistory.map((feedback, index) => (
                        <motion.div
                          key={feedback.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="p-4 rounded-lg border border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                              {feedback.title}
                            </h4>
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3 h-3 ${
                                    i < feedback.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                                  }`} 
                                />
                              ))}
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <Chip 
                                size="sm" 
                                className="bg-blue-100 text-blue-800"
                              >
                                {feedback.category}
                              </Chip>
                              <Chip 
                                size="sm" 
                                className={
                                  feedback.status === 'reviewed' ? 'bg-green-100 text-green-800' :
                                  feedback.status === 'resolved' ? 'bg-purple-100 text-purple-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }
                              >
                                {feedback.status}
                              </Chip>
                              <Chip 
                                size="sm" 
                                className={
                                  feedback.impact === 'high' ? 'bg-red-100 text-red-800' :
                                  'bg-gray-100 text-gray-800'
                                }
                              >
                                {feedback.impact} impact
                              </Chip>
                            </div>
                            <span className="text-xs text-gray-500">
                              {feedback.date}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardBody>
                </Card>
              </motion.div>

              {/* Badge Showcase */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Card>
                  <CardBody className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center">
                          <Trophy className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            Rozet Koleksiyonu
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Son kazandığın rozetler
                          </p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        onClick={() => navigate('/customer/badges')}
                      >
                        Tümünü Gör
                      </Button>
                    </div>

                    {/* Badge Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-3 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">{userStats?.totalBadges || 0}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Toplam Rozet</div>
                      </div>
                      <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">{userStats?.totalPoints || 0}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Toplam Puan</div>
                      </div>
                      <div className="text-center p-3 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">#{userStats?.rank || 0}</div>
                        <div className="text-xs text-gray-600 dark:text-gray-400">Sıralama</div>
                      </div>
                    </div>

                    {/* Recent Badges */}
                    <div className="grid grid-cols-4 gap-3">
                      {userBadges.filter(b => b.unlocked).slice(0, 4).map((badge, index) => (
                        <motion.div
                          key={badge.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <BadgeCard
                            badge={badge}
                            size="sm"
                            onClick={() => {
                              setSelectedBadge(badge)
                              setShowUnlockAnimation(true)
                            }}
                          />
                        </motion.div>
                      ))}
                      
                      {/* Show placeholder if not enough badges */}
                      {Array.from({ length: Math.max(0, 4 - userBadges.filter(b => b.unlocked).length) }).map((_, index) => (
                        <div key={`placeholder-${index}`} className="w-20 h-20 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg flex items-center justify-center">
                          <span className="text-gray-400 text-xs">Rozet Kazan</span>
                        </div>
                      ))}
                    </div>

                    {/* Badge notifications */}
                    {notifications.length > 0 && (
                      <div className="mt-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg border border-green-200 dark:border-green-700">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          <span className="text-sm font-medium text-green-800 dark:text-green-300">
                            🎉 {notifications[0].message}
                          </span>
                        </div>
                      </div>
                    )}
                  </CardBody>
                </Card>
              </motion.div>
            </div>
          </div>
        </main>
      </div>

      {/* Badge Unlock Animation */}
      <BadgeUnlockAnimation
        badge={selectedBadge}
        isVisible={showUnlockAnimation}
        onClose={() => {
          setShowUnlockAnimation(false)
          setSelectedBadge(null)
        }}
      />
    </div>
  )
}

export default CustomerDashboard
