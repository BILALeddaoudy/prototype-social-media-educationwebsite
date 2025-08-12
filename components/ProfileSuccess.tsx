import { motion } from 'motion/react';
import { Check } from 'lucide-react';

interface ProfileSuccessProps {
  onNext: () => void;
}

export function ProfileSuccess({ onNext }: ProfileSuccessProps) {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-sm w-full"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-24 h-24 bg-green-100 rounded-full mx-auto mb-8 flex items-center justify-center"
        >
          <Check className="w-12 h-12 text-green-600" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-3xl mb-4 text-gray-900"
        >
          Profile Created!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-gray-600 mb-8 text-lg"
        >
          Your personalized experience is ready. Let's explore your interests together.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNext}
          className="w-full bg-black text-white py-4 rounded-2xl transition-all duration-200 hover:bg-gray-900"
        >
          Get Started
        </motion.button>
      </motion.div>
    </div>
  );
}