import { motion } from 'motion/react';

interface LanguageSelectionProps {
  onLanguageSelect: (language: 'en' | 'ar') => void;
}

export function LanguageSelection({ onLanguageSelect }: LanguageSelectionProps) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-12">
          <h1 className="text-3xl mb-2 text-gray-900">Choose Language</h1>
          <p className="text-gray-600">Select your preferred language</p>
        </div>

        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onLanguageSelect('en')}
            className="w-full border-2 border-gray-200 text-gray-900 py-6 rounded-2xl transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 text-left px-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg">English</div>
                <div className="text-sm text-gray-500">English</div>
              </div>
              <div className="text-2xl">🇺🇸</div>
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onLanguageSelect('ar')}
            className="w-full border-2 border-gray-200 text-gray-900 py-6 rounded-2xl transition-all duration-200 hover:border-gray-300 hover:bg-gray-50 text-left px-6"
            dir="rtl"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg">العربية</div>
                <div className="text-sm text-gray-500">Arabic</div>
              </div>
              <div className="text-2xl">🇸🇦</div>
            </div>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}