import { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, Image, FileText, Video, Smile } from 'lucide-react';

interface NewContentScreenProps {
  language: 'en' | 'ar';
}

export function NewContentScreen({ language }: NewContentScreenProps) {
  const [contentText, setContentText] = useState('');
  const [selectedType, setSelectedType] = useState('text');
  const isRTL = language === 'ar';

  const contentTypes = [
    { id: 'text', icon: FileText, label: language === 'en' ? 'Text Post' : 'منشور نصي' },
    { id: 'image', icon: Image, label: language === 'en' ? 'Photo' : 'صورة' },
    { id: 'video', icon: Video, label: language === 'en' ? 'Video' : 'فيديو' },
    { id: 'camera', icon: Camera, label: language === 'en' ? 'Camera' : 'كاميرا' },
  ];

  const handlePost = () => {
    if (contentText.trim()) {
      // Handle posting content
      setContentText('');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="p-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h1 className="text-3xl mb-4">{language === 'en' ? 'Create New Post' : 'إنشاء منشور جديد'}</h1>
          </motion.div>

          {/* Content Type Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-4 gap-3 mb-6"
          >
            {contentTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`p-4 rounded-2xl border-2 transition-all ${
                  selectedType === type.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <type.icon className="w-6 h-6 mx-auto mb-2" />
                <div className="text-sm">{type.label}</div>
              </button>
            ))}
          </motion.div>

          {/* Content Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <div className="bg-card border border-border rounded-2xl p-4">
              <div className="flex items-start space-x-3 mb-4">
                <div className="w-10 h-10 bg-muted rounded-full"></div>
                <div className="flex-1">
                  <div className="font-medium mb-1">{language === 'en' ? 'Your Name' : 'اسمك'}</div>
                  <textarea
                    value={contentText}
                    onChange={(e) => setContentText(e.target.value)}
                    placeholder={language === 'en' ? "What's on your mind?" : 'بم تفكر؟'}
                    className="w-full h-32 p-0 border-0 bg-transparent resize-none focus:outline-none"
                  />
                </div>
              </div>

              {/* Media Preview Area */}
              {selectedType !== 'text' && (
                <div className="border-2 border-dashed border-border rounded-xl p-8 text-center mb-4">
                  <div className="w-12 h-12 bg-muted rounded-full mx-auto mb-3 flex items-center justify-center">
                    {selectedType === 'image' && <Image className="w-6 h-6" />}
                    {selectedType === 'video' && <Video className="w-6 h-6" />}
                    {selectedType === 'camera' && <Camera className="w-6 h-6" />}
                  </div>
                  <p className="text-muted-foreground">
                    {language === 'en' 
                      ? `Click to add ${selectedType}` 
                      : `انقر لإضافة ${selectedType === 'image' ? 'صورة' : selectedType === 'video' ? 'فيديو' : 'صورة'}`
                    }
                  </p>
                </div>
              )}

              {/* Post Options */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button className="p-2 hover:bg-accent rounded-full">
                    <Smile className="w-5 h-5" />
                  </button>
                  <select className="bg-transparent border border-border rounded-lg px-3 py-1 text-sm">
                    <option>{language === 'en' ? 'Public' : 'عام'}</option>
                    <option>{language === 'en' ? 'Friends' : 'الأصدقاء'}</option>
                    <option>{language === 'en' ? 'Private' : 'خاص'}</option>
                  </select>
                </div>
                
                <button
                  onClick={handlePost}
                  disabled={!contentText.trim()}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {language === 'en' ? 'Post' : 'نشر'}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Recent Drafts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg mb-4">{language === 'en' ? 'Recent Drafts' : 'المسودات الحديثة'}</h3>
            <div className="space-y-3">
              {[1, 2].map((draft) => (
                <div key={draft} className="bg-card border border-border rounded-xl p-4 hover:bg-accent/50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium mb-1">
                        {language === 'en' ? 'Draft title' : 'عنوان المسودة'}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {language === 'en' ? 'Saved 2 hours ago' : 'تم الحفظ منذ ساعتين'}
                      </div>
                    </div>
                    <button className="text-primary hover:text-primary/80">
                      {language === 'en' ? 'Continue' : 'متابعة'}
                    </button>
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