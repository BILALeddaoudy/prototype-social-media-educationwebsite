import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Check } from 'lucide-react';

interface InterestSelectionProps {
  language: 'en' | 'ar';
  onInterestsSelect: (interests: string[]) => void;
}

const interests = {
  en: [
    {
      id: 'philosophy',
      title: 'Philosophy',
      subtitle: 'الفلسفة',
      subcategories: ['Ethics', 'Logic', 'Metaphysics', 'Aesthetics', 'Epistemology']
    },
    {
      id: 'science',
      title: 'Science',
      subtitle: 'العلوم',
      subcategories: ['Physics', 'Chemistry', 'Biology', 'Astronomy', 'Earth Science', 'Mathematics', 'Computer Science', 'Social Sciences', 'Psychology', 'Sociology', 'Anthropology', 'Political Science', 'Economics']
    },
    {
      id: 'arts',
      title: 'Arts',
      subtitle: 'الفنون',
      subcategories: ['Visual Arts', 'Performing Arts', 'Literature', 'Cinema', 'Architecture', 'Music', 'Design', 'Photography']
    },
    {
      id: 'technology',
      title: 'Technology',
      subtitle: 'التكنولوجيا',
      subcategories: ['Information Technology', 'Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering', 'Robotics', 'Biotechnology', 'Artificial Intelligence', 'Nanotechnology']
    },
    {
      id: 'culture',
      title: 'Culture & Society',
      subtitle: 'الثقافة والمجتمع',
      subcategories: ['History', 'Politics', 'Law', 'Religion', 'Education', 'Communication', 'Media Studies']
    },
    {
      id: 'medicine',
      title: 'Medicine & Health',
      subtitle: 'الطب والصحة',
      subcategories: ['General Medicine', 'Surgery', 'Nursing', 'Pharmacy', 'Dentistry', 'Public Health', 'Veterinary Medicine']
    },
    {
      id: 'environment',
      title: 'Environment & Nature',
      subtitle: 'البيئة والطبيعة',
      subcategories: ['Environmental Science', 'Ecology', 'Agriculture', 'Geography', 'Oceanography', 'Meteorology']
    },
    {
      id: 'language',
      title: 'Language & Communication',
      subtitle: 'اللغة والاتصال',
      subcategories: ['Linguistics', 'Translation', 'Interpretation', 'Literature Studies']
    }
  ],
  ar: [
    {
      id: 'philosophy',
      title: 'الفلسفة',
      subtitle: 'Philosophy',
      subcategories: ['الأخلاق', 'المنطق', 'ما وراء الطبيعة', 'علم الجمال', 'نظرية المعرفة']
    },
    {
      id: 'science',
      title: 'العلوم',
      subtitle: 'Science',
      subcategories: ['الفيزياء', 'الكيمياء', 'الأحياء', 'الفلك', 'علوم الأرض', 'الرياضيات', 'علوم الحاسوب', 'العلوم الاجتماعية', 'علم النفس', 'علم الاجتماع', 'علم الإنسان', 'العلوم السياسية', 'الاقتصاد']
    },
    {
      id: 'arts',
      title: 'الفنون',
      subtitle: 'Arts',
      subcategories: ['الفنون البصرية', 'الفنون الأدائية', 'الأدب', 'فن السينما', 'العمارة', 'الموسيقى', 'التصميم', 'التصوير الفوتوغرافي']
    },
    {
      id: 'technology',
      title: 'التكنولوجيا',
      subtitle: 'Technology',
      subcategories: ['تكنولوجيا المعلومات', 'الهندسة', 'الهندسة الميكانيكية', 'الهندسة الكهربائية', 'الهندسة المدنية', 'الروبوتات', 'التكنولوجيا الحيوية', 'الذكاء الاصطناعي', 'تكنولوجيا النانو']
    },
    {
      id: 'culture',
      title: 'الثقافة والمجتمع',
      subtitle: 'Culture & Society',
      subcategories: ['التاريخ', 'السياسة', 'القانون', 'الدين', 'التعليم', 'الاتصال', 'دراسات الإعلام']
    },
    {
      id: 'medicine',
      title: 'الطب والصحة',
      subtitle: 'Medicine & Health',
      subcategories: ['الطب العام', 'الجراحة', 'التمريض', 'الصيدلة', 'طب الأسنان', 'الصحة العامة', 'الطب البيطري']
    },
    {
      id: 'environment',
      title: 'البيئة والطبيعة',
      subtitle: 'Environment & Nature',
      subcategories: ['علوم البيئة', 'علم البيئة', 'الزراعة', 'الجغرافيا', 'علم المحيطات', 'علم الأرصاد الجوية']
    },
    {
      id: 'language',
      title: 'اللغة والاتصال',
      subtitle: 'Language & Communication',
      subcategories: ['علم اللغة', 'الترجمة', 'التفسير', 'دراسات الأدب']
    }
  ]
};

export function InterestSelection({ language, onInterestsSelect }: InterestSelectionProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const toggleInterest = (interestId: string) => {
    setSelectedInterests(prev => 
      prev.includes(interestId) 
        ? prev.filter(id => id !== interestId)
        : [...prev, interestId]
    );
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
  };

  const handleContinue = () => {
    onInterestsSelect(selectedInterests);
  };

  const currentInterests = interests[language];
  const isRTL = language === 'ar';

  return (
    <div className="min-h-screen bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="px-6 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl mb-2 text-gray-900">
              {language === 'en' ? 'What interests you?' : 'ما الذي يثير اهتمامك؟'}
            </h1>
            <p className="text-gray-600">
              {language === 'en' ? 'Select your areas of interest' : 'اختر مجالات اهتمامك'}
            </p>
          </div>

          <div className="space-y-3 mb-8">
            {currentInterests.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-gray-200 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        selectedInterests.includes(category.id)
                          ? 'bg-black border-black'
                          : 'border-gray-300'
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleInterest(category.id);
                      }}
                    >
                      {selectedInterests.includes(category.id) && (
                        <Check className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className="text-left">
                      <div className="text-lg">{category.title}</div>
                      <div className="text-sm text-gray-500">{category.subtitle}</div>
                    </div>
                  </div>
                  <ChevronRight 
                    className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedCategory === category.id ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {expandedCategory === category.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-gray-100 bg-gray-50 px-6 py-4"
                  >
                    <div className="grid grid-cols-1 gap-2">
                      {category.subcategories.map((sub, index) => (
                        <div key={index} className="text-sm text-gray-600 py-1 px-2">
                          {sub}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {selectedInterests.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="fixed bottom-6 left-6 right-6 max-w-2xl mx-auto"
            >
              <button
                onClick={handleContinue}
                className="w-full bg-black text-white py-4 rounded-2xl transition-all duration-200 hover:bg-gray-900"
              >
                {language === 'en' 
                  ? `Continue with ${selectedInterests.length} ${selectedInterests.length === 1 ? 'interest' : 'interests'}`
                  : `المتابعة مع ${selectedInterests.length} ${selectedInterests.length === 1 ? 'اهتمام' : 'اهتمامات'}`
                }
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}