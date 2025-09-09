import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardBody, Avatar, Chip, Tabs, Tab, Button, Select, SelectItem } from '@nextui-org/react'
import { Trophy, Crown, Medal, Star, TrendingUp, Users, Calendar, Filter } from 'lucide-react'
import Sidebar from '../../components/dashboard/Sidebar'
import Header from '../../components/dashboard/Header'
import { useBadgeSystem } from '../../hooks/useBadgeSystem'
import BadgeCard from '../../components/badges/BadgeCard'

function LeaderboardPage() {
  const { leaderboard, userStats, isLoading } = useBadgeSystem('current-user')
  const [activeTab, setActiveTab] = useState('overall')
  const [timeFilter, setTimeFilter] = useState('all-time')

  const timeFilters = [
    { key: 'all-time', label: 'Tüm Zamanlar' },
    { key: 'this-month', label: 'Bu Ay' },
    { key: 'this-week', label: 'Bu Hafta' },
    { key: 'today', label: 'Bugün' }
  ]

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />
      case 2: return <Medal className="w-6 h-6 text-gray-400" />
      case 3: return <Medal className="w-6 h-6 text-orange-600" />
      default: return <span className="w-6 h-6 flex items-center justify-center text-sm font-bold text-gray-600">#{rank}</span>
    }
  }

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1: return { color: 'warning', text: '🥇 1.' }
      case 2: return { color: 'default', text: '🥈 2.' }
      case 3: return { color: 'warning', text: '🥉 3.' }
      default: return { color: 'primary', text: `#${rank}` }
    }
  }

  const topUsers = leaderboard.slice(0, 3)
  const otherUsers = leaderboard.slice(3)

  if (isLoading) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar userType="customer" />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Liderlik Tablosu" subtitle="Sıralama yükleniyor..." userType="customer" />
          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">Liderlik tablosu yükleniyor...</p>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar userType="customer" />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Liderlik Tablosu" 
          subtitle="En başarılı rozet koleksiyoncularını keşfet"
          userType="customer" 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <Trophy className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold">Liderlik Tablosu</h2>
                        <p className="text-white/90">En başarılı rozet koleksiyoncuları</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-3xl font-bold">#{userStats?.rank || 0}</div>
                      <div className="text-sm text-white/80">Senin Sıran</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mt-6">
                    <div className="text-center">
                      <div className="text-xl font-bold">{userStats?.totalBadges || 0}</div>
                      <div className="text-xs text-white/80">Rozetlerin</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold">{userStats?.totalPoints || 0}</div>
                      <div className="text-xs text-white/80">Puanın</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold">{userStats?.level || 1}</div>
                      <div className="text-xs text-white/80">Seviye</div>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <Tabs
                      selectedKey={activeTab}
                      onSelectionChange={(key) => setActiveTab(key as string)}
                      classNames={{
                        tabList: "bg-gray-100 dark:bg-gray-800",
                        cursor: "bg-gradient-to-r from-purple-500 to-pink-500",
                        tab: "text-gray-600 dark:text-gray-400",
                        tabContent: "group-data-[selected=true]:text-white"
                      }}
                    >
                      <Tab key="overall" title="Genel Sıralama" />
                      <Tab key="weekly" title="Haftalık" />
                      <Tab key="monthly" title="Aylık" />
                    </Tabs>

                    <Select
                      placeholder="Zaman Filtresi"
                      selectedKeys={timeFilter ? [timeFilter] : []}
                      onSelectionChange={(keys) => setTimeFilter(Array.from(keys)[0] as string)}
                      className="min-w-[150px]"
                      variant="bordered"
                      startContent={<Filter className="w-4 h-4 text-gray-400" />}
                    >
                      {timeFilters.map((filter) => (
                        <SelectItem key={filter.key} value={filter.key}>
                          {filter.label}
                        </SelectItem>
                      ))}
                    </Select>
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Top 3 Podium */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card>
                <CardBody className="p-8">
                  <h3 className="text-xl font-bold text-center mb-8 text-gray-900 dark:text-white">
                    🏆 En İyi 3 Rozet Koleksiyoncusu
                  </h3>
                  
                  <div className="flex items-end justify-center space-x-8">
                    {/* 2nd Place */}
                    {topUsers[1] && (
                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-center"
                      >
                        <div className="w-20 h-16 bg-gradient-to-t from-gray-300 to-gray-400 rounded-t-lg flex items-end justify-center mb-4 relative">
                          <div className="absolute -top-12">
                            <Avatar
                              src={topUsers[1].avatar}
                              className="w-16 h-16 border-4 border-gray-300"
                            />
                            <div className="absolute -top-2 -right-2">
                              <Medal className="w-6 h-6 text-gray-400" />
                            </div>
                          </div>
                          <span className="text-white font-bold text-lg mb-2">2</span>
                        </div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {topUsers[1].username}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {topUsers[1].totalPoints} puan
                        </p>
                        <div className="flex justify-center mt-2 space-x-1">
                          {topUsers[1].topBadges.slice(0, 3).map((badge) => (
                            <div key={badge.id} className="w-6 h-6 text-sm">
                              {badge.icon}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* 1st Place */}
                    {topUsers[0] && (
                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center"
                      >
                        <div className="w-24 h-20 bg-gradient-to-t from-yellow-400 to-yellow-500 rounded-t-lg flex items-end justify-center mb-4 relative">
                          <div className="absolute -top-14">
                            <Avatar
                              src={topUsers[0].avatar}
                              className="w-20 h-20 border-4 border-yellow-400"
                            />
                            <div className="absolute -top-2 -right-2">
                              <Crown className="w-8 h-8 text-yellow-500" />
                            </div>
                          </div>
                          <span className="text-white font-bold text-xl mb-2">1</span>
                        </div>
                        <h4 className="font-bold text-lg text-gray-900 dark:text-white">
                          {topUsers[0].username}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {topUsers[0].totalPoints} puan
                        </p>
                        <Chip size="sm" className="bg-yellow-100 text-yellow-800 mt-1">
                          👑 Şampiyon
                        </Chip>
                        <div className="flex justify-center mt-2 space-x-1">
                          {topUsers[0].topBadges.slice(0, 3).map((badge) => (
                            <div key={badge.id} className="w-6 h-6 text-sm">
                              {badge.icon}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* 3rd Place */}
                    {topUsers[2] && (
                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-center"
                      >
                        <div className="w-20 h-12 bg-gradient-to-t from-orange-400 to-orange-500 rounded-t-lg flex items-end justify-center mb-4 relative">
                          <div className="absolute -top-10">
                            <Avatar
                              src={topUsers[2].avatar}
                              className="w-14 h-14 border-4 border-orange-400"
                            />
                            <div className="absolute -top-1 -right-1">
                              <Medal className="w-5 h-5 text-orange-600" />
                            </div>
                          </div>
                          <span className="text-white font-bold mb-1">3</span>
                        </div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">
                          {topUsers[2].username}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {topUsers[2].totalPoints} puan
                        </p>
                        <div className="flex justify-center mt-2 space-x-1">
                          {topUsers[2].topBadges.slice(0, 3).map((badge) => (
                            <div key={badge.id} className="w-6 h-6 text-sm">
                              {badge.icon}
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </CardBody>
              </Card>
            </motion.div>

            {/* Full Leaderboard */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card>
                <CardBody className="p-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Tam Sıralama
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Tüm kullanıcıların rozet performansı
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {leaderboard.map((user, index) => {
                      const rankBadge = getRankBadge(user.rank)
                      const isCurrentUser = user.userId === 'current-user'
                      
                      return (
                        <motion.div
                          key={user.userId}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className={`flex items-center space-x-4 p-4 rounded-lg border transition-colors ${
                            isCurrentUser 
                              ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 dark:from-purple-900/20 dark:to-pink-900/20 dark:border-purple-700' 
                              : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700'
                          }`}
                        >
                          {/* Rank */}
                          <div className="flex items-center justify-center w-12">
                            {getRankIcon(user.rank)}
                          </div>

                          {/* User Info */}
                          <Avatar
                            src={user.avatar}
                            className="w-12 h-12"
                          />
                          
                          <div className="flex-1">
                            <div className="flex items-center space-x-2">
                              <h4 className={`font-semibold ${isCurrentUser ? 'text-purple-700 dark:text-purple-300' : 'text-gray-900 dark:text-white'}`}>
                                {user.username}
                                {isCurrentUser && <span className="text-sm text-purple-600"> (Sen)</span>}
                              </h4>
                              {user.isVip && (
                                <Chip size="sm" className="bg-yellow-100 text-yellow-800">
                                  VIP
                                </Chip>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Seviye {user.level} • {user.totalBadges} rozet
                            </p>
                          </div>

                          {/* Top Badges */}
                          <div className="flex space-x-1">
                            {user.topBadges.slice(0, 3).map((badge) => (
                              <div key={badge.id} className="relative group">
                                <div className="w-8 h-8 text-lg">
                                  {badge.icon}
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Points */}
                          <div className="text-right min-w-[80px]">
                            <div className={`text-lg font-bold ${isCurrentUser ? 'text-purple-700 dark:text-purple-300' : 'text-gray-900 dark:text-white'}`}>
                              {user.totalPoints}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              puan
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default LeaderboardPage
