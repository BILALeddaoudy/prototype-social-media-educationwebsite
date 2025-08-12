import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, X } from 'lucide-react';

interface SearchScreenProps {
  language: 'en' | 'ar';
}

export function SearchScreen({ language }: SearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const isRTL = language === 'ar';

  const categories = [
    { id: 'all', label: language === 'en' ? 'All' : 'الكل' },
    { id: 'people', label: language === 'en' ? 'People' : 'الأشخاص' },
    { id: 'posts', label: language === 'en' ? 'Posts' : 'المنشورات' },
    { id: 'topics', label: language === 'en' ? 'Topics' : 'المواضيع' },
  ];

  const searchResults = [
    { type: 'person', name: 'أحمد محمد', description: 'مهتم بالفلسفة والتكنولوجيا' },
    { type: 'post', title: 'مقال عن الذكاء الاصطناعي', author: 'سارة أحمد' },
    { type: 'topic', name: 'الفيزياء الكمية', followers: '1.2k' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          {/* Search Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-3xl mb-4">{language === 'en' ? 'Search' : 'البحث'}</h1>
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'en' ? 'Search for people, posts, topics...' : 'ابحث عن الأشخاص والمنشورات والمواضيع...'}
                className="w-full pl-12 pr-4 py-3 bg-input-background border border-border rounded-2xl focus:outline-none focus:ring-2 focus:ring-ring"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              )}
            </div>
          </motion.div>

          {/* Filter Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex space-x-2 mb-6 overflow-x-auto pb-2"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground hover:bg-accent'
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Search Results */}
          <div className="space-y-4">
            {searchQuery ? (
              searchResults.map((result, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-4 hover:bg-accent/50 transition-colors cursor-pointer"
                >
                  {result.type === 'person' && (
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-muted rounded-full"></div>
                      <div>
                        <div className="font-medium">{result.name}</div>
                        <div className="text-sm text-muted-foreground">{result.description}</div>
                      </div>
                    </div>
                  )}
                  {result.type === 'post' && (
                    <div>
                      <div className="font-medium mb-1">{result.title}</div>
                      <div className="text-sm text-muted-foreground">by {result.author}</div>
                    </div>
                  )}
                  {result.type === 'topic' && (
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{result.name}</div>
                        <div className="text-sm text-muted-foreground">{result.followers} followers</div>
                      </div>
                      <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm">
                        {language === 'en' ? 'Follow' : 'متابعة'}
                      </button>
                    </div>
                  )}
                </motion.div>
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg mb-2">{language === 'en' ? 'Start searching' : 'ابدأ البحث'}</h3>
                <p className="text-muted-foreground">
                  {language === 'en' 
                    ? 'Enter keywords to find people, posts, and topics' 
                    : 'أدخل الكلمات المفتاحية للعثور على الأشخاص والمنشورات والمواضيع'
                  }
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}