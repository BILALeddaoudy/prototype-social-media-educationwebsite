import { motion } from 'motion/react';
import { Moon, Sun, Globe, Bell, Shield, User, HelpCircle, LogOut } from 'lucide-react';
import { useTheme } from '../ThemeContext';

interface SettingsScreenProps {
  language: 'en' | 'ar';
  onLanguageChange: (language: 'en' | 'ar') => void;
}

export function SettingsScreen({ language, onLanguageChange }: SettingsScreenProps) {
  const { theme, toggleTheme } = useTheme();
  const isRTL = language === 'ar';

  const settingsGroups = [
    {
      title: language === 'en' ? 'Appearance' : 'المظهر',
      items: [
        {
          icon: theme === 'light' ? Moon : Sun,
          label: language === 'en' ? 'Dark Mode' : 'الوضع المظلم',
          type: 'toggle',
          value: theme === 'dark',
          onChange: toggleTheme,
        },
        {
          icon: Globe,
          label: language === 'en' ? 'Language' : 'اللغة',
          type: 'select',
          value: language,
          options: [
            { value: 'en', label: 'English' },
            { value: 'ar', label: 'العربية' },
          ],
          onChange: onLanguageChange,
        },
      ],
    },
    {
      title: language === 'en' ? 'Notifications' : 'الإشعارات',
      items: [
        {
          icon: Bell,
          label: language === 'en' ? 'Push Notifications' : 'الإشعارات المباشرة',
          type: 'toggle',
          value: true,
          onChange: () => {},
        },
        {
          icon: Bell,
          label: language === 'en' ? 'Email Notifications' : 'إشعارات البريد الإلكتروني',
          type: 'toggle',
          value: false,
          onChange: () => {},
        },
      ],
    },
    {
      title: language === 'en' ? 'Privacy & Security' : 'الخصوصية والأمان',
      items: [
        {
          icon: Shield,
          label: language === 'en' ? 'Privacy Settings' : 'إعدادات الخصوصية',
          type: 'navigate',
          onClick: () => {},
        },
        {
          icon: User,
          label: language === 'en' ? 'Blocked Users' : 'المستخدمون المحظورون',
          type: 'navigate',
          onClick: () => {},
        },
      ],
    },
    {
      title: language === 'en' ? 'Support' : 'الدعم',
      items: [
        {
          icon: HelpCircle,
          label: language === 'en' ? 'Help Center' : 'مركز المساعدة',
          type: 'navigate',
          onClick: () => {},
        },
        {
          icon: LogOut,
          label: language === 'en' ? 'Sign Out' : 'تسجيل الخروج',
          type: 'action',
          onClick: () => {},
          danger: true,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl mb-2">{language === 'en' ? 'Settings' : 'الإعدادات'}</h1>
            <p className="text-muted-foreground">
              {language === 'en' 
                ? 'Manage your account and preferences' 
                : 'إدارة حسابك وتفضيلاتك'
              }
            </p>
          </motion.div>

          {/* Settings Groups */}
          <div className="space-y-8">
            {settingsGroups.map((group, groupIndex) => (
              <motion.div
                key={groupIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: groupIndex * 0.1 }}
              >
                <h3 className="text-lg mb-4">{group.title}</h3>
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                  {group.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className={`p-4 flex items-center justify-between hover:bg-accent/50 transition-colors ${
                        itemIndex < group.items.length - 1 ? 'border-b border-border' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-full ${item.danger ? 'bg-destructive/10' : 'bg-muted'}`}>
                          <item.icon className={`w-5 h-5 ${item.danger ? 'text-destructive' : ''}`} />
                        </div>
                        <span className={item.danger ? 'text-destructive' : ''}>{item.label}</span>
                      </div>

                      <div>
                        {item.type === 'toggle' && (
                          <button
                            onClick={item.onChange}
                            className={`relative w-12 h-6 rounded-full transition-colors ${
                              item.value ? 'bg-primary' : 'bg-switch-background'
                            }`}
                          >
                            <div
                              className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                                item.value ? 'translate-x-6' : 'translate-x-0.5'
                              }`}
                            />
                          </button>
                        )}

                        {item.type === 'select' && (
                          <select
                            value={item.value}
                            onChange={(e) => item.onChange?.(e.target.value)}
                            className="bg-input-background border border-border rounded-lg px-3 py-1"
                          >
                            {item.options?.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        )}

                        {(item.type === 'navigate' || item.type === 'action') && (
                          <button
                            onClick={item.onClick}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            →
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}