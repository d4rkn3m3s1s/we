import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Input, 
  Button, 
  Dropdown, 
  DropdownTrigger, 
  DropdownMenu, 
  DropdownItem,
  Badge,
  Avatar,
  Card,
  CardBody
} from '@nextui-org/react'
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  LogOut, 
  Plus,
  Download,
  HelpCircle,
  Moon,
  Sun
} from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'
import GlobalSearch from '../ui/GlobalSearch'

interface HeaderProps {
  title?: string
  subtitle?: string
  userType?: 'dealer' | 'customer'
}

function Header({ title = 'Dashboard', subtitle, userType = 'customer' }: HeaderProps) {
  const navigate = useNavigate()
  const { isDark, toggleTheme } = useTheme()
  const [searchValue, setSearchValue] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const notifications = [
    {
      id: 1,
      title: 'New positive review received',
      message: '2 minutes ago',
      type: 'success',
      unread: true
    },
    {
      id: 2,
      title: 'Support ticket escalated',
      message: '15 minutes ago',
      type: 'warning',
      unread: true
    },
    {
      id: 3,
      title: 'AI analysis completed',
      message: '1 hour ago',
      type: 'info',
      unread: false
    }
  ]

  const unreadCount = notifications.filter(n => n.unread).length

  const handleSearch = (value: string) => {
    setSearchValue(value)
    if (value.trim()) {
      setIsSearchOpen(true)
    }
  }

  const handleSearchFocus = () => {
    setIsSearchOpen(true)
  }

  const handleNewSurvey = () => {
    // Navigate to survey creation page
    console.log('Creating new survey...')
  }

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4"
    >
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
            {subtitle && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <Input
            placeholder="Search... (Ctrl+K)"
            value={searchValue}
            onValueChange={handleSearch}
            onFocus={handleSearchFocus}
            startContent={<Search className="w-4 h-4 text-gray-400" />}
            variant="bordered"
            classNames={{
              input: "bg-transparent cursor-pointer",
              inputWrapper: "border-gray-200 hover:border-gray-300 focus-within:border-purple-500"
            }}
            readOnly
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Action Buttons */}
          {userType === 'dealer' && (
            <>
              <Button
                variant="bordered"
                startContent={<Plus className="w-4 h-4" />}
                className="border-purple-200 text-purple-600 hover:bg-purple-50"
                onClick={handleNewSurvey}
              >
                New Survey
              </Button>
              
              <Button
                variant="light"
                isIconOnly
                className="text-gray-500 hover:text-gray-700"
              >
                <Download className="w-5 h-5" />
              </Button>
            </>
          )}

          {/* Theme Toggle */}
          <Button
            variant="light"
            isIconOnly
            onClick={toggleTheme}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </Button>

          {/* Help */}
          <Button
            variant="light"
            isIconOnly
            className="text-gray-500 hover:text-gray-700"
          >
            <HelpCircle className="w-5 h-5" />
          </Button>

          {/* Notifications */}
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Button variant="light" isIconOnly className="relative">
                <Badge 
                  content={unreadCount} 
                  color="danger" 
                  size="sm"
                  isInvisible={unreadCount === 0}
                >
                  <Bell className="w-5 h-5 text-gray-500 hover:text-gray-700" />
                </Badge>
              </Button>
            </DropdownTrigger>
            <DropdownMenu 
              aria-label="Notifications"
              className="w-80"
              itemClasses={{
                base: "gap-4"
              }}
            >
              <DropdownItem key="header" className="h-14 gap-2" textValue="Notifications">
                <div className="flex justify-between items-center w-full">
                  <span className="font-semibold">Notifications</span>
                  <Button size="sm" variant="light" className="text-xs">
                    Mark all read
                  </Button>
                </div>
              </DropdownItem>
              
              {notifications.map((notification) => (
                <DropdownItem 
                  key={notification.id} 
                  className="h-auto py-3"
                  textValue={notification.title}
                >
                  <Card className="w-full shadow-none border-0">
                    <CardBody className="p-0">
                      <div className="flex items-start space-x-3">
                        <div className={`w-2 h-2 rounded-full mt-2 ${
                          notification.type === 'success' ? 'bg-green-500' :
                          notification.type === 'warning' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        } ${notification.unread ? 'animate-pulse' : 'opacity-50'}`} />
                        <div className="flex-1">
                          <p className={`text-sm ${notification.unread ? 'font-medium' : 'font-normal'} text-gray-900 dark:text-white`}>
                            {notification.title}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {notification.message}
                          </p>
                        </div>
                      </div>
                    </CardBody>
                  </Card>
                </DropdownItem>
              ))}
              
              <DropdownItem key="view-all" textValue="View all notifications">
                <Button variant="light" className="w-full text-purple-600">
                  View all notifications
                </Button>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>

          {/* User Menu */}
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <Avatar
                as="button"
                className="transition-transform"
                src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                size="sm"
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="profile" className="h-14 gap-2" textValue="Profile">
                <p className="font-semibold">Signed in as</p>
                <p className="font-semibold">
                  {userType === 'dealer' ? 'sarah@company.com' : 'ahmet@email.com'}
                </p>
              </DropdownItem>
              
              <DropdownItem 
                key="settings" 
                startContent={<Settings className="w-4 h-4" />}
                textValue="Settings"
              >
                Settings
              </DropdownItem>
              
              <DropdownItem 
                key="profile-settings" 
                startContent={<User className="w-4 h-4" />}
                textValue="Profile"
              >
                Profile
              </DropdownItem>
              
              <DropdownItem 
                key="logout" 
                color="danger" 
                startContent={<LogOut className="w-4 h-4" />}
                textValue="Log Out"
                onClick={handleLogout}
              >
                Log Out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>
      
      {/* Global Search Modal */}
      <GlobalSearch 
        isOpen={isSearchOpen} 
        onClose={() => setIsSearchOpen(false)} 
      />
    </motion.header>
  )
}

export default Header
