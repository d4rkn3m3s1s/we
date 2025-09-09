import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Modal, 
  ModalContent, 
  ModalBody, 
  Input, 
  Button,
  Chip,
  Divider
} from '@nextui-org/react'
import { Search, Clock, X, ArrowRight } from 'lucide-react'
import { useGlobalSearch } from '../../hooks/useGlobalSearch'

interface GlobalSearchProps {
  isOpen: boolean
  onClose: () => void
}

function GlobalSearch({ isOpen, onClose }: GlobalSearchProps) {
  const navigate = useNavigate()
  const { 
    query, 
    setQuery, 
    groupedResults, 
    isSearching, 
    recentSearches, 
    addToRecentSearches, 
    clearRecentSearches 
  } = useGlobalSearch()

  const handleResultClick = (url: string) => {
    addToRecentSearches(query)
    navigate(url)
    onClose()
    setQuery('')
  }

  const handleRecentSearchClick = (searchTerm: string) => {
    setQuery(searchTerm)
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'page': return 'Sayfa'
      case 'badge': return 'Rozet'
      case 'feedback': return 'Geri Bildirim'
      case 'user': return 'Kullanıcı'
      case 'business': return 'İşletme'
      default: return type
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'page': return 'primary'
      case 'badge': return 'warning'
      case 'feedback': return 'success'
      case 'user': return 'secondary'
      case 'business': return 'danger'
      default: return 'default'
    }
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose}
      size="2xl"
      placement="top"
      backdrop="blur"
      classNames={{
        modal: "mt-20",
        backdrop: "bg-black/50"
      }}
    >
      <ModalContent>
        <ModalBody className="p-0">
          {/* Search Input */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <Input
              placeholder="Ara... (sayfalar, rozetler, işletmeler)"
              value={query}
              onValueChange={setQuery}
              startContent={<Search className="w-5 h-5 text-gray-400" />}
              endContent={
                query && (
                  <Button
                    isIconOnly
                    variant="light"
                    size="sm"
                    onClick={() => setQuery('')}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )
              }
              size="lg"
              variant="flat"
              classNames={{
                input: "text-lg",
                inputWrapper: "border-0 bg-gray-50 dark:bg-gray-800"
              }}
              autoFocus
            />
          </div>

          {/* Search Results */}
          <div className="max-h-96 overflow-y-auto">
            {isSearching && (
              <div className="p-6 text-center">
                <div className="animate-spin w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full mx-auto"></div>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Aranıyor...</p>
              </div>
            )}

            {!isSearching && query && Object.keys(groupedResults).length === 0 && (
              <div className="p-6 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  "{query}" için sonuç bulunamadı
                </p>
              </div>
            )}

            {!isSearching && query && Object.keys(groupedResults).length > 0 && (
              <div className="p-4">
                {Object.entries(groupedResults).map(([type, results], groupIndex) => (
                  <div key={type} className={groupIndex > 0 ? 'mt-6' : ''}>
                    <div className="flex items-center gap-2 mb-3">
                      <Chip 
                        size="sm" 
                        color={getTypeColor(type) as any}
                        variant="flat"
                      >
                        {getTypeLabel(type)}
                      </Chip>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {results.length} sonuç
                      </span>
                    </div>
                    
                    <div className="space-y-1">
                      {results.map((result, index) => (
                        <motion.div
                          key={result.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          onClick={() => handleResultClick(result.url)}
                          className="
                            flex items-center gap-3 p-3 rounded-lg cursor-pointer
                            hover:bg-gray-100 dark:hover:bg-gray-800
                            transition-colors group
                          "
                        >
                          <div className="text-2xl flex-shrink-0">
                            {result.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
                              {result.title}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {result.description}
                            </p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 opacity-0 group-hover:opacity-100 transition-all" />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Recent Searches */}
            {!query && recentSearches.length > 0 && (
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Son Aramalar
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="light"
                    onClick={clearRecentSearches}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    Temizle
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search, index) => (
                    <Chip
                      key={index}
                      variant="flat"
                      className="cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700"
                      onClick={() => handleRecentSearchClick(search)}
                    >
                      {search}
                    </Chip>
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {!query && recentSearches.length === 0 && (
              <div className="p-6 text-center">
                <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-600 dark:text-gray-400">
                  Sayfalar, rozetler ve daha fazlasını arayın
                </p>
              </div>
            )}
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  )
}

export default GlobalSearch
