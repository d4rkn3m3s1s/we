import { motion } from 'framer-motion'
import { Button, Card, CardBody, Switch } from '@nextui-org/react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { 
  Check, 
  X, 
  Star, 
  Zap, 
  Crown, 
  Rocket,
  ArrowLeft,
  Users,
  MessageSquare,
  BarChart3,
  Shield
} from 'lucide-react'
import ParticleBackground from '../components/ui/ParticleBackground'
import ThemeToggle from '../components/ui/ThemeToggle'

function PricingPage() {
  const navigate = useNavigate()
  const [isYearly, setIsYearly] = useState(false)

  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      description: 'Perfect for small businesses getting started',
      monthlyPrice: 29,
      yearlyPrice: 290,
      color: 'from-blue-500 to-cyan-500',
      features: [
        { name: 'Up to 100 feedback responses/month', included: true },
        { name: 'Basic AI sentiment analysis', included: true },
        { name: '1 QR code campaign', included: true },
        { name: 'Email support', included: true },
        { name: 'Basic dashboard', included: true },
        { name: 'Advanced analytics', included: false },
        { name: 'Custom branding', included: false },
        { name: 'API access', included: false },
        { name: 'Priority support', included: false }
      ]
    },
    {
      name: 'Professional',
      icon: Star,
      description: 'Ideal for growing businesses',
      monthlyPrice: 79,
      yearlyPrice: 790,
      color: 'from-purple-500 to-pink-500',
      popular: true,
      features: [
        { name: 'Up to 1,000 feedback responses/month', included: true },
        { name: 'Advanced AI sentiment analysis', included: true },
        { name: '5 QR code campaigns', included: true },
        { name: 'Priority email support', included: true },
        { name: 'Advanced dashboard', included: true },
        { name: 'Advanced analytics & reports', included: true },
        { name: 'Custom branding', included: true },
        { name: 'API access', included: false },
        { name: '24/7 phone support', included: false }
      ]
    },
    {
      name: 'Enterprise',
      icon: Crown,
      description: 'For large organizations with advanced needs',
      monthlyPrice: 199,
      yearlyPrice: 1990,
      color: 'from-orange-500 to-red-500',
      features: [
        { name: 'Unlimited feedback responses', included: true },
        { name: 'Enterprise AI with custom models', included: true },
        { name: 'Unlimited QR code campaigns', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'Custom dashboard & white-label', included: true },
        { name: 'Advanced analytics & reports', included: true },
        { name: 'Full custom branding', included: true },
        { name: 'Full API access & webhooks', included: true },
        { name: '24/7 priority phone support', included: true }
      ]
    }
  ]

  const getPrice = (plan: typeof plans[0]) => {
    const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice
    const period = isYearly ? 'year' : 'month'
    const savings = isYearly ? Math.round(((plan.monthlyPrice * 12) - plan.yearlyPrice) / (plan.monthlyPrice * 12) * 100) : 0
    
    return { price, period, savings }
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <ParticleBackground />
      
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 p-6"
      >
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            startContent={<ArrowLeft className="w-4 h-4" />}
            className="text-gray-700 dark:text-gray-300"
          >
            Back to Home
          </Button>
          
          <ThemeToggle />
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Rocket className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Choose Your Perfect Plan
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Start your AI-powered feedback journey today. All plans include our core features 
              with 14-day free trial and no setup fees.
            </p>
            
            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <span className={`font-medium ${!isYearly ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500'}`}>
                Monthly
              </span>
              <Switch
                isSelected={isYearly}
                onValueChange={setIsYearly}
                color="secondary"
                size="lg"
              />
              <span className={`font-medium ${isYearly ? 'text-purple-600 dark:text-purple-400' : 'text-gray-500'}`}>
                Yearly
              </span>
              {isYearly && (
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  Save up to 17%
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative z-10 px-4 sm:px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => {
              const { price, period, savings } = getPrice(plan)
              const IconComponent = plan.icon
              
              return (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative"
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <Card className={`h-full ${plan.popular ? 'ring-2 ring-purple-500 shadow-2xl scale-105' : 'shadow-lg'} hover:shadow-xl transition-all duration-300`}>
                    <CardBody className="p-8">
                      {/* Plan Header */}
                      <div className="text-center mb-8">
                        <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          {plan.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">
                          {plan.description}
                        </p>
                      </div>
                      
                      {/* Pricing */}
                      <div className="text-center mb-8">
                        <div className="flex items-baseline justify-center gap-1">
                          <span className="text-4xl font-bold text-gray-900 dark:text-white">
                            ${price}
                          </span>
                          <span className="text-gray-600 dark:text-gray-300">
                            /{period}
                          </span>
                        </div>
                        {isYearly && savings > 0 && (
                          <p className="text-green-600 text-sm mt-1">
                            Save {savings}% annually
                          </p>
                        )}
                      </div>
                      
                      {/* Features */}
                      <div className="space-y-4 mb-8">
                        {plan.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start gap-3">
                            {feature.included ? (
                              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            ) : (
                              <X className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                            )}
                            <span className={`text-sm ${feature.included ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                              {feature.name}
                            </span>
                          </div>
                        ))}
                      </div>
                      
                      {/* CTA Button */}
                      <Button
                        size="lg"
                        className={`w-full font-semibold ${
                          plan.popular 
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600' 
                            : 'border-2 border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800'
                        }`}
                        variant={plan.popular ? 'solid' : 'bordered'}
                        onClick={() => navigate('/dealer/register')}
                      >
                        Start Free Trial
                      </Button>
                    </CardBody>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Comparison */}
      <section className="relative z-10 px-4 sm:px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose QRATEX?
            </h2>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: 'Trusted by 10,000+',
                description: 'Businesses worldwide trust QRATEX for their feedback management'
              },
              {
                icon: MessageSquare,
                title: '99.9% Uptime',
                description: 'Reliable service with enterprise-grade infrastructure'
              },
              {
                icon: BarChart3,
                title: 'Real-time Analytics',
                description: 'Get instant insights with our advanced AI-powered analytics'
              },
              {
                icon: Shield,
                title: 'Enterprise Security',
                description: 'Bank-level security with SOC 2 Type II compliance'
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 px-4 sm:px-6 pb-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
          </motion.div>
          
          <div className="space-y-6">
            {[
              {
                question: 'Can I change my plan at any time?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.'
              },
              {
                question: 'Is there a free trial?',
                answer: 'Yes, all plans come with a 14-day free trial. No credit card required to start.'
              },
              {
                question: 'What happens if I exceed my plan limits?',
                answer: 'We\'ll notify you when you approach your limits. You can upgrade your plan or purchase additional capacity.'
              },
              {
                question: 'Do you offer custom enterprise solutions?',
                answer: 'Yes, we offer custom solutions for large enterprises. Contact our sales team for a personalized quote.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardBody className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {faq.answer}
                    </p>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default PricingPage
