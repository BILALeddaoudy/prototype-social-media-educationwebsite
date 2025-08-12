import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, User, Users, MessageCircle, Plus, Menu, Home, Settings, Bell, Heart, Bookmark, HelpCircle, Moon, Sun } from 'lucide-react';
import { SearchScreen } from './screens/SearchScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { FriendsScreen } from './screens/FriendsScreen';
import { MessagesScreen } from './screens/MessagesScreen';
import { NewContentScreen } from './screens/NewContentScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { useTheme } from './ThemeContext';

interface MainAppProps {
  language: 'en' | 'ar';
  interests: string[];
  onLanguageChange: (language: 'en' | 'ar') => void;
}

type Screen = 'home' | 'search' | 'profile' | 'friends' | 'messages' | 'new' | 'notifications' | 'favorites' | 'saved' | 'settings' | 'help';

export function MainApp({ language, interests, onLanguageChange }: MainAppProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const { theme, toggleTheme } = useTheme();
  const isRTL = language === 'ar';

  const navItems = [
    { id: 'search', icon: Search, label: language === 'en' ? 'Search' : 'البحث' },
    { id: 'profile', icon: User, label: language === 'en' ? 'Profile' : 'الملف الشخصي' },
    { id: 'friends', icon: Users, label: language === 'en' ? 'Friends' : 'الأصدقاء' },
    { id: 'messages', icon: MessageCircle, label: language === 'en' ? 'Messages' : 'الرسائل' },
    { id: 'new', icon: Plus, label: language === 'en' ? 'New' : 'جديد' },
  ];

  const sidebarItems = [
    { id: 'home', icon: Home, label: language === 'en' ? 'Home' : 'الرئيسية' },
    { id: 'notifications', icon: Bell, label: language === 'en' ? 'Notifications' : 'الإشعارات' },
    { id: 'favorites', icon: Heart, label: language === 'en' ? 'Favorites' : 'المفضلة' },
    { id: 'saved', icon: Bookmark, label: language === 'en' ? 'Saved' : 'المحفوظة' },
    { id: 'settings', icon: Settings, label: language === 'en' ? 'Settings' : 'الإعدادات' },
    { id: 'help', icon: HelpCircle, label: language === 'en' ? 'Help' : 'المساعدة' },
  ];

  const handleNavigation = (screen: Screen) => {
    setCurrentScreen(screen);
    setSidebarOpen(false);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'search':
        return <SearchScreen language={language} />;
      case 'profile':
        return <ProfileScreen language={language} interests={interests} />;
      case 'friends':
        return <FriendsScreen language={language} />;
      case 'messages':
        return <MessagesScreen language={language} />;
      case 'new':
        return <NewContentScreen language={language} />;
      case 'settings':
        return <SettingsScreen language={language} onLanguageChange={onLanguageChange} />;
      case 'notifications':
        return <NotificationsScreen language={language} />;
      case 'favorites':
        return <FavoritesScreen language={language} />;
      case 'saved':
        return <SavedScreen language={language} />;
      case 'help':
        return <HelpScreen language={language} />;
      default:
        return <HomeScreen language={language} interests={interests} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Top Navigation */}
      <header className="bg-card border-b border-border sticky top-0 z-40">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-accent rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <div className="flex items-center space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id as Screen)}
                  className={`p-2 hover:bg-accent rounded-lg transition-colors flex flex-col items-center space-y-1 ${
                    currentScreen === item.id ? 'text-primary' : ''
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 z-50"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: isRTL ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isRTL ? '100%' : '-100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className={`fixed top-0 ${isRTL ? 'right-0' : 'left-0'} h-full w-80 bg-card z-50 shadow-2xl border-r border-border`}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-xl">
                    {language === 'en' ? 'Menu' : 'القائمة'}
                  </h2>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={toggleTheme}
                      className="p-2 hover:bg-accent rounded-lg transition-colors"
                    >
                      {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => setSidebarOpen(false)}
                      className="p-2 hover:bg-accent rounded-lg"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {sidebarItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleNavigation(item.id as Screen)}
                      className={`w-full flex items-center space-x-3 p-3 hover:bg-accent rounded-lg transition-colors text-left ${
                        currentScreen === item.id ? 'bg-accent text-primary' : ''
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                {interests.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-border">
                    <h3 className="text-sm text-muted-foreground mb-4">
                      {language === 'en' ? 'Your Interests' : 'اهتماماتك'}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {interests.slice(0, 5).map((interest, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                        >
                          {interest}
                        </span>
                      ))}
                      {interests.length > 5 && (
                        <span className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                          +{interests.length - 5}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main>
        {renderScreen()}
      </main>
    </div>
  );
}

// Placeholder screens for the remaining functionality
function HomeScreen({ language, interests }: { language: 'en' | 'ar'; interests: string[] }) {
  const isRTL = language === 'ar';
  
  return (
    <div className="min-h-screen bg-background text-foreground" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl mb-2">
              {language === 'en' ? 'Welcome to your feed' : 'مرحباً بك في خلاصتك'}
            </h1>
            <p className="text-muted-foreground">
              {language === 'en' 
                ? 'Discover content based on your interests' 
                : 'اكتشف محتوى يناسب اهتماماتك'
              }
            </p>
          </div>

          <div className="space-y-6">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: item * 0.1 }}
                className="bg-card rounded-2xl p-6 shadow-sm border border-border"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-muted rounded-full"></div>
                  <div>
                    <div className="text-sm">Sample User</div>
                    <div className="text-xs text-muted-foreground">2 hours ago</div>
                  </div>
                </div>
                <p className="mb-4">
                  {language === 'en'
                    ? 'This is a sample post about one of your selected interests. The content will be personalized based on your preferences.'
                    : 'هذا منشور عينة حول أحد اهتماماتك المختارة. سيتم تخصيص المحتوى بناءً على تفضيلاتك.'
                  }
                </p>
                <div className="flex items-center space-x-6 text-muted-foreground">
                  <button className="flex items-center space-x-2 hover:text-destructive transition-colors">
                    <Heart className="w-5 h-5" />
                    <span>24</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-primary transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>12</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function NotificationsScreen({ language }: { language: 'en' | 'ar' }) {
  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl mb-6">{language === 'en' ? 'Notifications' : 'الإشعارات'}</h1>
        <div className="text-center py-12">
          <Bell className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            {language === 'en' ? 'No new notifications' : 'لا توجد إشعارات جديدة'}
          </p>
        </div>
      </div>
    </div>
  );
}

function FavoritesScreen({ language }: { language: 'en' | 'ar' }) {
  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl mb-6">{language === 'en' ? 'Favorites' : 'المفضلة'}</h1>
        <div className="text-center py-12">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            {language === 'en' ? 'No favorites yet' : 'لا توجد مفضلة بعد'}
          </p>
        </div>
      </div>
    </div>
  );
}

function SavedScreen({ language }: { language: 'en' | 'ar' }) {
  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl mb-6">{language === 'en' ? 'Saved' : 'المحفوظة'}</h1>
        <div className="text-center py-12">
          <Bookmark className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">
            {language === 'en' ? 'No saved items' : 'لا توجد عناصر محفوظة'}
          </p>
        </div>
      </div>
    </div>
  );
}

function HelpScreen({ language }: { language: 'en' | 'ar' }) {
  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl mb-6">{language === 'en' ? 'Help Center' : 'مركز المساعدة'}</h1>
        <div className="space-y-4">
          <div className="bg-card border border-border rounded-2xl p-4">
            <h3 className="text-lg mb-2">{language === 'en' ? 'Getting Started' : 'البدء'}</h3>
            <p className="text-muted-foreground">
              {language === 'en' 
                ? 'Learn how to use the platform and explore your interests'
                : 'تعلم كيفية استخدام المنصة واستكشاف اهتماماتك'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}