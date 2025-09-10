import { motion } from 'framer-motion'
import { Button, Card, CardBody } from '@nextui-org/react'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { 
  QrCode, 
  Brain, 
  BarChart3, 
  TrendingUp, 
  Users, 
  MessageSquare,
  Star,
  Zap,
  Shield,
  ArrowRight,
  Menu,
  X
} from 'lucide-react'
import ParticleBackground from '../components/ui/ParticleBackground'
import GradientCard from '../components/ui/GradientCard'
import Preloader from '../components/ui/Preloader'
import ThemeToggle from '../components/ui/ThemeToggle'
import ScrollToTop from '../components/ui/ScrollToTop'
import CookieBanner from '../components/ui/CookieBanner'
import LiveChat from '../components/ui/LiveChat'
import { Input } from '@nextui-org/react'
import { Mail, CheckCircle, Plus, Minus } from 'lucide-react'

function LandingPage() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isSubscribing, setIsSubscribing] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || isSubscribing) return

    setIsSubscribing(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true)
      setIsSubscribing(false)
      setEmail('')
      
      // Reset after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000)
    }, 1500)
  }

  const features = [
    {
      icon: Brain,
      title: 'AI Sentiment Analysis',
      description: 'Advanced natural language processing to understand customer emotions and intent behind every piece of feedback.',
      gradient: 'primary' as const
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Live dashboards with actionable insights, trend analysis, and predictive analytics to stay ahead of customer needs.',
      gradient: 'secondary' as const
    },
    {
      icon: MessageSquare,
      title: 'Smart Categorization',
      description: 'Automatically organize feedback into relevant categories and topics using machine learning algorithms.',
      gradient: 'tertiary' as const
    },
    {
      icon: TrendingUp,
      title: 'Predictive Insights',
      description: 'Forecast customer satisfaction trends and identify potential issues before they become problems.',
      gradient: 'primary' as const
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level security with end-to-end encryption, GDPR compliance, and advanced access controls.',
      gradient: 'secondary' as const
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Seamless workflow management with role-based access, automated notifications, and team analytics.',
      gradient: 'tertiary' as const
    }
  ]

  const testimonials = [
    {
      name: 'Ahmet Yılmaz',
      role: 'Restoran Sahibi',
      content: 'Qratex sayesinde müşteri memnuniyetimiz %40 arttı. AI analizleri gerçekten çok değerli!',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Elif Kaya',
      role: 'Otel Müdürü',
      content: 'QR kod sistemi çok pratik. Müşterilerimiz kolayca geri bildirim bırakabiliyor.',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'Mehmet Demir',
      role: 'Kafe Sahibi',
      content: 'Canlı raporlama özelliği sayesinde sorunları hemen fark edip çözüyoruz.',
      rating: 5,
      avatar: '👨‍🍳'
    }
  ]

  const faqs = [
    {
      question: 'What is QRATEX and how does it work?',
      answer: 'QRATEX is an AI-powered feedback management platform that uses QR codes to collect customer feedback and provides real-time sentiment analysis. Simply generate QR codes, place them in your business, and customers can quickly leave feedback by scanning the code.'
    },
    {
      question: 'How accurate is the AI sentiment analysis?',
      answer: 'Our AI sentiment analysis achieves 95%+ accuracy using advanced natural language processing. It can detect emotions, intent, and context in multiple languages, providing you with precise insights into customer satisfaction.'
    },
    {
      question: 'Can I customize the QR codes and feedback forms?',
      answer: 'Yes! You can fully customize QR codes with your branding, colors, and logo. Feedback forms can also be tailored to match your brand and include custom questions specific to your business needs.'
    },
    {
      question: 'Is my customer data secure?',
      answer: 'Absolutely. We use bank-level encryption, are SOC 2 Type II compliant, and follow GDPR regulations. Your data is stored securely and never shared with third parties without your explicit consent.'
    },
    {
      question: 'Do you offer integrations with other tools?',
      answer: 'Yes, we integrate with popular tools like Slack, Microsoft Teams, Zapier, and major CRM systems. Our API also allows custom integrations with your existing business tools.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We offer 24/7 email support for all plans, priority phone support for Professional plans, and dedicated account managers for Enterprise customers. We also provide comprehensive documentation and video tutorials.'
    }
  ]

  return (
    <>
      <Preloader isLoading={isLoading} onComplete={() => setIsLoading(false)} />
      
      <div className="min-h-screen relative overflow-hidden">
        <ParticleBackground />
      
      {/* Header */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 p-6"
      >
        <nav className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              QRATEX
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a 
              href="#features" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Features
            </a>
            <button 
              onClick={() => navigate('/pricing')}
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors"
            >
              Pricing
            </button>
            <a 
              href="#admin" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('admin')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Admin
            </a>
            <a 
              href="#dashboard" 
              className="text-gray-700 hover:text-purple-600 font-medium transition-colors cursor-pointer"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Dashboard
            </a>
            <Button 
              variant="ghost"
              className="text-gray-700 hover:text-purple-600 font-medium"
              onClick={() => navigate('/dealer/login')}
            >
              Sign In
            </Button>
            <ThemeToggle size="md" className="mr-2" />
            <Button 
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-6"
              onClick={() => navigate('/dealer/register')}
            >
              Start Free Trial
            </Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle size="sm" />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/dealer/login')}
              className="text-gray-700 text-xs px-2"
            >
              Sign In
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </nav>
        
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-200"
          >
            <div className="px-6 py-4 space-y-3">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-purple-600 font-medium py-2"
              >
                Features
              </button>
              <button 
                onClick={() => {
                  navigate('/pricing');
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-purple-600 font-medium py-2"
              >
                Pricing
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('admin')?.scrollIntoView({ behavior: 'smooth' });
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-purple-600 font-medium py-2"
              >
                Admin
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('dashboard')?.scrollIntoView({ behavior: 'smooth' });
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-700 hover:text-purple-600 font-medium py-2"
              >
                Dashboard
              </button>
              <Button 
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold"
                onClick={() => {
                  navigate('/dealer/register');
                  setIsMobileMenuOpen(false);
                }}
              >
                Start Free Trial
              </Button>
            </div>
          </motion.div>
        )}
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center mb-4">
                <span className="text-purple-600 text-sm font-semibold bg-purple-100 px-3 py-1 rounded-full">
                  🚀 AI-Powered Intelligence Platform
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                <span className="text-gray-900 dark:text-white">Transform Feedback Into </span>
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  Actionable Intelligence
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 leading-relaxed">
                Harness the power of advanced AI to analyze, understand, and act on 
                customer feedback in real-time. Make data-driven decisions that drive 
                growth and customer satisfaction.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 py-4 text-lg"
                  onClick={() => navigate('/dealer/register')}
                  endContent={<ArrowRight className="w-5 h-5" />}
                >
                  Start Your Free Trial
                </Button>
                <Button
                  size="lg"
                  variant="bordered"
                  className="border-2 border-purple-500 text-purple-600 font-semibold px-8 py-4 text-lg hover:bg-purple-50"
                >
                  Watch Demo
                </Button>
              </div>
              
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-8 mt-6 sm:mt-8 space-y-2 sm:space-y-0 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>No Credit Card Required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span>14-Day Free Trial</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span>Setup in Minutes</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <GradientCard className="transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">Dashboard Preview</h3>
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Total Feedback</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">2,847</p>
                        <p className="text-sm text-green-600">+12%</p>
                      </div>
                      <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-4 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400">Satisfaction</p>
                        <p className="text-2xl font-bold text-gray-900 dark:text-white">4.8</p>
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">AI Insights</p>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        "Müşteri memnuniyeti son hafta %15 arttı. Hizmet kalitesi övgüleri dikkat çekiyor."
                      </p>
                    </div>
                  </div>
                </GradientCard>
              </div>
              
              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 blur-xl"
              />
              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full opacity-20 blur-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Intelligent Feedback Management
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Advanced AI capabilities that transform how you collect, analyze, and act on 
              customer feedback.
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GradientCard gradient={feature.gradient}>
                  <div className="text-center">
                    <div className={`inline-flex p-4 rounded-xl mb-4 ${
                      feature.gradient === 'primary' ? 'bg-gradient-to-br from-purple-500 to-pink-500' :
                      feature.gradient === 'secondary' ? 'bg-gradient-to-br from-blue-500 to-cyan-500' :
                      'bg-gradient-to-br from-orange-500 to-red-500'
                    }`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </GradientCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="dashboard" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300">
              Thousands of businesses improve customer experience with QRATEX.
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="glass backdrop-blur-xl border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardBody className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="text-3xl mr-3">{testimonial.avatar}</div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    
                    <p className="text-gray-700 dark:text-gray-300 italic">
                      "{testimonial.content}"
                    </p>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="admin" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your 
              Feedback Strategy?
            </h2>
            <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8">
              Join thousands of companies using QRATEX to turn customer feedback into 
              competitive advantage.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-purple-600 font-semibold px-8 py-4 text-lg hover:bg-gray-100"
                onClick={() => navigate('/dealer/register')}
                endContent={<ArrowRight className="w-5 h-5" />}
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="bordered"
                className="border-2 border-white text-white font-semibold px-8 py-4 text-lg hover:bg-white/10"
              >
                Schedule Demo
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-16 bg-gray-50 dark:bg-gray-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Stay Updated with QRATEX
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Get the latest insights on AI-powered feedback management, product updates, 
              and exclusive tips delivered straight to your inbox.
            </p>
            
            {!isSubscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1"
                  size="lg"
                  startContent={<Mail className="w-4 h-4 text-gray-400" />}
                />
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubscribing || !email}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50"
                >
                  {isSubscribing ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Subscribing...
                    </div>
                  ) : (
                    'Subscribe'
                  )}
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 text-green-600 dark:text-green-400"
              >
                <CheckCircle className="w-6 h-6" />
                <span className="text-lg font-semibold">Successfully subscribed! Check your email.</span>
              </motion.div>
            )}
            
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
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
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Everything you need to know about QRATEX
            </p>
          </motion.div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                  <CardBody className="p-0">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                        {faq.question}
                      </h3>
                      <motion.div
                        animate={{ rotate: openFaq === index ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {openFaq === index ? (
                          <Minus className="w-5 h-5 text-purple-500 flex-shrink-0" />
                        ) : (
                          <Plus className="w-5 h-5 text-purple-500 flex-shrink-0" />
                        )}
                      </motion.div>
                    </button>
                    
                    <motion.div
                      initial={false}
                      animate={{
                        height: openFaq === index ? 'auto' : 0,
                        opacity: openFaq === index ? 1 : 0
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Still have questions? We're here to help!
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 hover:from-purple-600 hover:to-pink-600"
              onClick={() => navigate('/contact')}
            >
              Contact Support
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-gray-900 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <QrCode className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">QRATEX</span>
              </div>
              <p className="text-gray-400 text-sm">
                Modern işletmeler için AI destekli 
                müşteri geri bildirim platformu.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button 
                    onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-white transition-colors text-left"
                  >
                    Feedback Collection
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/dealer/dashboard')}
                    className="hover:text-white transition-colors text-left"
                  >
                    AI Analytics
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/customer/scanner')}
                    className="hover:text-white transition-colors text-left"
                  >
                    QR Generator
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/dealer/ai-insights')}
                    className="hover:text-white transition-colors text-left"
                  >
                    AI Assistant
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Dashboards</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button 
                    onClick={() => navigate('/dealer/dashboard')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Admin Dashboard
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/customer/dashboard')}
                    className="hover:text-white transition-colors text-left"
                  >
                    User Dashboard
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/dealer/feedback')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Comments
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => navigate('/customer/feedback')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Quick Rating
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button 
                    onClick={() => navigate('/customer/settings')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Help Center
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => window.open('https://docs.qratex.com', '_blank')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Documentation
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => window.open('https://status.qratex.com', '_blank')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Status
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => window.open('/privacy', '_blank')}
                    className="hover:text-white transition-colors text-left"
                  >
                    Privacy
                  </button>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2024 QRATEX. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
      </div>
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
      
      {/* Cookie Banner */}
      <CookieBanner />
      
      {/* Live Chat */}
      <LiveChat />
    </>
  )
}

export default LandingPage
