import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Send, Phone, Video, MoreHorizontal } from 'lucide-react';

interface MessagesScreenProps {
  language: 'en' | 'ar';
}

export function MessagesScreen({ language }: MessagesScreenProps) {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [messageText, setMessageText] = useState('');
  const isRTL = language === 'ar';

  const chats = [
    { 
      id: 1, 
      name: 'أحمد محمد', 
      lastMessage: 'مرحباً، كيف حالك؟', 
      time: '2m',
      unread: 2,
      online: true 
    },
    { 
      id: 2, 
      name: 'سارة أحمد', 
      lastMessage: 'شكراً لك على المساعدة', 
      time: '1h',
      unread: 0,
      online: false 
    },
    { 
      id: 3, 
      name: 'محمد علي', 
      lastMessage: 'نراك غداً', 
      time: '3h',
      unread: 1,
      online: true 
    },
  ];

  const messages = [
    { id: 1, text: 'مرحباً! كيف حالك؟', sender: 'other', time: '10:30' },
    { id: 2, text: 'أهلاً، بخير الحمد لله. وأنت؟', sender: 'me', time: '10:32' },
    { id: 3, text: 'بخير أيضاً، شكراً لك', sender: 'other', time: '10:33' },
    { id: 4, text: 'ما رأيك في الموضوع الذي ناقشناه أمس؟', sender: 'other', time: '10:35' },
  ];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Handle sending message
      setMessageText('');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="flex h-screen">
        {/* Chat List */}
        <div className="w-1/3 border-r border-border bg-card">
          <div className="p-4">
            <h1 className="text-2xl mb-4">{language === 'en' ? 'Messages' : 'الرسائل'}</h1>
            
            {/* Search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder={language === 'en' ? 'Search messages...' : 'البحث في الرسائل...'}
                className="w-full pl-10 pr-4 py-2 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Chat List */}
            <div className="space-y-2">
              {chats.map((chat) => (
                <motion.button
                  key={chat.id}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedChat(chat.id)}
                  className={`w-full p-3 rounded-xl text-left transition-colors ${
                    selectedChat === chat.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-accent'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-muted rounded-full"></div>
                        {chat.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border border-background"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{chat.name}</div>
                        <div className="text-sm opacity-70 truncate">{chat.lastMessage}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs opacity-70">{chat.time}</div>
                      {chat.unread > 0 && (
                        <div className="mt-1 w-5 h-5 bg-destructive text-destructive-foreground text-xs rounded-full flex items-center justify-center">
                          {chat.unread}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-border bg-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-muted rounded-full"></div>
                    <div>
                      <div className="font-medium">
                        {chats.find(c => c.id === selectedChat)?.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {language === 'en' ? 'Online' : 'متصل'}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-accent rounded-full">
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-accent rounded-full">
                      <Video className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-accent rounded-full">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                          message.sender === 'me'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-secondary-foreground'
                        }`}
                      >
                        <div>{message.text}</div>
                        <div className="text-xs opacity-70 mt-1">{message.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-border bg-card">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={language === 'en' ? 'Type a message...' : 'اكتب رسالة...'}
                    className="flex-1 px-4 py-2 bg-input-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <button
                    onClick={handleSendMessage}
                    className="p-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center">
              <div>
                <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-4"></div>
                <h3 className="text-lg mb-2">{language === 'en' ? 'Select a chat' : 'اختر محادثة'}</h3>
                <p className="text-muted-foreground">
                  {language === 'en' 
                    ? 'Choose a conversation to start messaging' 
                    : 'اختر محادثة لبدء المراسلة'
                  }
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}