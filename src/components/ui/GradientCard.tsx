import { motion } from 'framer-motion'
import { Card, CardBody } from '@nextui-org/react'
import { ReactNode } from 'react'

interface GradientCardProps {
  children: ReactNode
  className?: string
  gradient?: 'primary' | 'secondary' | 'tertiary'
  hover?: boolean
}

function GradientCard({ 
  children, 
  className = '', 
  gradient = 'primary',
  hover = true 
}: GradientCardProps) {
  const gradientClasses = {
    primary: 'bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-200/20',
    secondary: 'bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-200/20',
    tertiary: 'bg-gradient-to-br from-orange-500/10 to-red-500/10 border-orange-200/20'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={className}
    >
      <Card className={`glass backdrop-blur-xl ${gradientClasses[gradient]} shadow-lg hover:shadow-xl transition-all duration-300`}>
        <CardBody className="p-6">
          {children}
        </CardBody>
      </Card>
    </motion.div>
  )
}

export default GradientCard
