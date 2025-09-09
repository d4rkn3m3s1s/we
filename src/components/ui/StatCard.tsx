import { motion } from 'framer-motion'
import { Card, CardBody } from '@nextui-org/react'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: 'positive' | 'negative' | 'neutral'
  icon: LucideIcon
  gradient?: 'primary' | 'secondary' | 'tertiary' | 'success'
}

function StatCard({ 
  title, 
  value, 
  change, 
  changeType = 'neutral', 
  icon: Icon,
  gradient = 'primary' 
}: StatCardProps) {
  const gradientClasses = {
    primary: 'bg-gradient-to-br from-purple-500 to-pink-500',
    secondary: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    tertiary: 'bg-gradient-to-br from-orange-500 to-red-500',
    success: 'bg-gradient-to-br from-green-500 to-emerald-500'
  }

  const changeColors = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-gray-600'
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <Card className="glass backdrop-blur-xl border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardBody className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{title}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{value}</p>
              {change && (
                <p className={`text-sm font-medium ${changeColors[changeType]}`}>
                  {changeType === 'positive' ? '+' : changeType === 'negative' ? '-' : ''}{change}
                </p>
              )}
            </div>
            <div className={`p-3 rounded-xl ${gradientClasses[gradient]} shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </CardBody>
      </Card>
    </motion.div>
  )
}

export default StatCard
