import { motion } from 'framer-motion'
import { Card, CardBody, Button } from '@nextui-org/react'
import { QrCode, Camera, Scan, CheckCircle } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'

function ScannerPage() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-gray-900 p-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                QR Kod Tarayıcı
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                İşletme QR kodlarını tarayarak hızlıca geri bildirim verin
              </p>
              
              <Card className="max-w-md mx-auto">
                <CardBody className="p-8 text-center">
                  <QrCode className="w-24 h-24 text-blue-500 mx-auto mb-6" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                    QR Kod Tarayıcı
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Kameranızı kullanarak QR kodları tarayın
                  </p>
                  <Button 
                    color="primary" 
                    size="lg"
                    startContent={<Camera className="w-5 h-5" />}
                  >
                    Kamerayı Başlat
                  </Button>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default ScannerPage
