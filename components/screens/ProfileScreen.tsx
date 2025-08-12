import { motion } from 'motion/react';
import { Edit, MapPin, Calendar, Users, Heart } from 'lucide-react';

interface ProfileScreenProps {
  language: 'en' | 'ar';
  interests: string[];
}

export function ProfileScreen({ language, interests }: ProfileScreenProps) {
  const isRTL = language === 'ar';

  const stats = [
    { label: language === 'en' ? 'Posts' : 'المنشورات', value: '127' },
    { label: language === 'en' ? 'Followers' : 'المتابعون', value: '2.4k' },
    { label: language === 'en' ? 'Following' : 'المتابَعون', value: '892' },
  ];

  const posts = [
    { id: 1, content: 'مشاركة حول الفلسفة والحياة...', likes: 24, comments: 8 },
    { id: 2, content: 'أفكار حول التكنولوجيا الحديثة...', likes: 31, comments: 12 },
    { id: 3, content: 'تأملات في الطبيعة والعلوم...', likes: 19, comments: 5 },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4"></div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center">
                <Edit className="w-4 h-4" />
              </button>
            </div>
            
            <h1 className="text-2xl mb-2">{language === 'en' ? 'Your Name' : 'اسمك'}</h1>
            <p className="text-muted-foreground mb-4">
              {language === 'en' 
                ? 'Passionate about philosophy, science, and technology'
                : 'شغوف بالفلسفة والعلوم والتكنولوجيا'
              }
            </p>

            <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>{language === 'en' ? 'Location' : 'الموقع'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>{language === 'en' ? 'Joined 2024' : 'انضم في 2024'}</span>
              </div>
            </div>

            <button className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors">
              {language === 'en' ? 'Edit Profile' : 'تعديل الملف الشخصي'}
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center bg-card border border-border rounded-2xl p-4">
                <div className="text-2xl font-medium">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Interests */}
          {interests.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h3 className="text-lg mb-4">{language === 'en' ? 'Interests' : 'الاهتمامات'}</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Posts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg mb-4">{language === 'en' ? 'Your Posts' : 'منشوراتك'}</h3>
            <div className="space-y-4">
              {posts.map((post) => (
                <div key={post.id} className="bg-card border border-border rounded-2xl p-4">
                  <p className="mb-4">{post.content}</p>
                  <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-4 h-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>{post.comments}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}