import { useState, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { AuthOptions } from './components/AuthOptions';
import { LanguageSelection } from './components/LanguageSelection';
import { InterestSelection } from './components/InterestSelection';
import { ProfileSuccess } from './components/ProfileSuccess';
import { MainApp } from './components/MainApp';
import { ThemeProvider } from './components/ThemeContext';

type AppState = 'landing' | 'auth' | 'language' | 'interests' | 'profile-success' | 'main';

function AppContent() {
  const [currentState, setCurrentState] = useState<AppState>('landing');
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'ar'>('en');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const handleStateChange = (newState: AppState) => {
    setCurrentState(newState);
  };

  const handleLanguageSelect = (language: 'en' | 'ar') => {
    setSelectedLanguage(language);
    setCurrentState('interests');
  };

  const handleInterestsSelect = (interests: string[]) => {
    setSelectedInterests(interests);
    setCurrentState('profile-success');
  };

  const handleLanguageChange = (language: 'en' | 'ar') => {
    setSelectedLanguage(language);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {currentState === 'landing' && (
        <LandingPage onNext={() => handleStateChange('auth')} />
      )}
      {currentState === 'auth' && (
        <AuthOptions onNext={() => handleStateChange('language')} />
      )}
      {currentState === 'language' && (
        <LanguageSelection onLanguageSelect={handleLanguageSelect} />
      )}
      {currentState === 'interests' && (
        <InterestSelection 
          language={selectedLanguage}
          onInterestsSelect={handleInterestsSelect}
        />
      )}
      {currentState === 'profile-success' && (
        <ProfileSuccess onNext={() => handleStateChange('main')} />
      )}
      {currentState === 'main' && (
        <MainApp 
          language={selectedLanguage} 
          interests={selectedInterests}
          onLanguageChange={handleLanguageChange}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}