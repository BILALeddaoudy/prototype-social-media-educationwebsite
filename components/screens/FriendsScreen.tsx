import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, UserPlus, MessageCircle, MoreHorizontal } from 'lucide-react';

interface FriendsScreenProps {
  language: 'en' | 'ar';
}

export function FriendsScreen({ language }: FriendsScreenProps) {
  const [activeTab, setActiveTab] = useState('friends');
  const isRTL = language === 'ar';

  const tabs = [
    { id: 'friends', label: language === 'en' ? 'Friends' : 'الأصدقاء' },
    { id: 'requests', label: language === 'en' ? 'Requests' : 'الطلبات' },
    { id: 'suggestions', label: language === 'en' ? 'Suggestions' : 'الاقتراحات' },
  ];

  const friends = [
    { id: 1, name: 'أحمد محمد', status: 'online', mutualFriends: 12 },
    { id: 2, name: 'سارة أحمد', status: 'offline', mutualFriends: 8 },
    { id: 3, name: 'محمد علي', status: 'online', mutualFriends: 15 },
  ];

  const requests = [
    { id: 1, name: 'فاطمة حسن', mutualFriends: 5 },
    { id: 2, name: 'عبدالله سالم', mutualFriends: 3 },
  ];

  const suggestions = [
    { id: 1, name: 'نور الدين', reason: 'same interests', mutualFriends: 7 },
    { id: 2, name: 'ليلى أحمد', reason: 'mutual friends', mutualFriends: 12 },
  ];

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
            <h1 className="text-3xl mb-6">{language === 'en' ? 'Friends' : 'الأصدقاء'}</h1>

            {/* Tabs */}
            <div className="flex space-x-1 bg-secondary rounded-2xl p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-4 rounded-xl transition-colors ${
                    activeTab === tab.id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Friends List */}
          {activeTab === 'friends' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {friends.map((friend) => (
                <div key={friend.id} className="bg-card border border-border rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 bg-muted rounded-full"></div>
                        <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-background ${
                          friend.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                        }`}></div>
                      </div>
                      <div>
                        <div className="font-medium">{friend.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {friend.mutualFriends} {language === 'en' ? 'mutual friends' : 'أصدقاء مشتركون'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 hover:bg-accent rounded-full">
                        <MessageCircle className="w-5 h-5" />
                      </button>
                      <button className="p-2 hover:bg-accent rounded-full">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Friend Requests */}
          {activeTab === 'requests' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {requests.map((request) => (
                <div key={request.id} className="bg-card border border-border rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-muted rounded-full"></div>
                      <div>
                        <div className="font-medium">{request.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {request.mutualFriends} {language === 'en' ? 'mutual friends' : 'أصدقاء مشتركون'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm">
                        {language === 'en' ? 'Accept' : 'قبول'}
                      </button>
                      <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm">
                        {language === 'en' ? 'Decline' : 'رفض'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Friend Suggestions */}
          {activeTab === 'suggestions' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {suggestions.map((suggestion) => (
                <div key={suggestion.id} className="bg-card border border-border rounded-2xl p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-muted rounded-full"></div>
                      <div>
                        <div className="font-medium">{suggestion.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {suggestion.mutualFriends} {language === 'en' ? 'mutual friends' : 'أصدقاء مشتركون'}
                        </div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm flex items-center space-x-2">
                      <UserPlus className="w-4 h-4" />
                      <span>{language === 'en' ? 'Add Friend' : 'إضافة صديق'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}