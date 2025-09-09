import { motion } from 'framer-motion'
import { Button, Card, CardBody } from '@nextui-org/react'
import { useNavigate } from 'react-router-dom'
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
  ArrowRight
} from 'lucide-react'
import ParticleBackground from '../components/ui/ParticleBackground'
import GradientCard from '../components/ui/GradientCard'

function LandingPage() {
  const navigate = useNavigate()

  const features = [
    {
      icon: QrCode,
      title: 'QR Kod ile Hızlı Geri Bildirim',
      description: 'Müşterileriniz QR kodu tarayarak anında geri bildirim bırakabilir.',
      gradient: 'primary' as const
    },
    {
      icon: Brain,
      title: 'AI Destekli Sentiment Analizi',
      description: 'Yapay zeka ile müşteri duygularını analiz edin ve içgörüler elde edin.',
      gradient: 'secondary' as const
    },
    {
      icon: BarChart3,
      title: 'Canlı Raporlama ve İçgörüler',
      description: 'Gerçek zamanlı dashboard ile performansınızı takip edin.',
      gradient: 'tertiary' as const
    },
    {
      icon: TrendingUp,
      title: 'Müşteri Memnuniyetini Artırın',
      description: 'Veri odaklı kararlarla müşteri deneyimini sürekli geliştirin.',
      gradient: 'primary' as const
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

  return (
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
          
          <div className="flex space-x-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/dealer/login')}
              className="text-gray-700 hover:text-purple-600"
            >
              Bayi Girişi
            </Button>
            <Button 
              variant="ghost"
              onClick={() => navigate('/customer/login')}
              className="text-gray-700 hover:text-purple-600"
            >
              Müşteri Girişi
            </Button>
          </div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-6xl font-bold mb-6">
                <span className="text-gray-900 dark:text-white">Transform Feedback Into </span>
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                  Actionable Intelligence
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                AI ile müşteri geri bildiriminizi anlayın, geliştirin, büyütün. 
                QR tabanlı hızlı geri bildirim toplama ve gerçek zamanlı analiz platformu.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-8 py-4 text-lg"
                  onClick={() => navigate('/dealer/register')}
                  endContent={<ArrowRight className="w-5 h-5" />}
                >
                  Ücretsiz Başla
                </Button>
                <Button
                  size="lg"
                  variant="bordered"
                  className="border-2 border-purple-500 text-purple-600 font-semibold px-8 py-4 text-lg hover:bg-purple-50"
                >
                  Demo İzle
                </Button>
              </div>
              
              <div className="flex items-center space-x-8 mt-8 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>Kredi Kartı Gerektirmez</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-yellow-500" />
                  <span>5 Dakikada Kurulum</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span>Sınırsız Kullanıcı</span>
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
      <section className="relative z-10 px-6 py-20 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Intelligent Feedback Management
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Gelişmiş AI yetenekleri ile müşteri geri bildirimlerinizi nasıl topladığınızı, 
              analiz ettiğinizi ve harekete geçirdiğinizi dönüştürün.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Müşterilerimiz Ne Diyor?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Binlerce işletme Qratex ile müşteri deneyimini geliştiriyor.
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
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
      <section className="relative z-10 px-6 py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Transform Your Feedback Strategy?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Binlerce şirket Qratex kullanarak müşteri geri bildirimlerini 
              rekabet avantajına dönüştürüyor.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-purple-600 font-semibold px-8 py-4 text-lg hover:bg-gray-100"
                onClick={() => navigate('/dealer/register')}
                endContent={<ArrowRight className="w-5 h-5" />}
              >
                Ücretsiz Başla
              </Button>
              <Button
                size="lg"
                variant="bordered"
                className="border-2 border-white text-white font-semibold px-8 py-4 text-lg hover:bg-white/10"
              >
                Demo Planla
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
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
              <h4 className="font-semibold mb-4">Ürün</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Feedback Collection</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Analytics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">QR Generator</a></li>
                <li><a href="#" className="hover:text-white transition-colors">AI Assistant</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Dashboards</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Admin Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">User Dashboard</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Comments</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Quick Rating</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Destek</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Yardım Merkezi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Dokümantasyon</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            © 2024 QRATEX. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandingPage
