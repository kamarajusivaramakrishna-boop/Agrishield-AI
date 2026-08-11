import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, CropDiagnosis, WeatherInfo, CropItem, SmartAlert } from '../types/agri';
import { translations, TranslationSet } from '../data/translations';
import { MOCK_WEATHER_LOCATIONS, INITIAL_CROPS, SMART_ALERTS, DEMO_SCENARIOS } from '../data/mockData';

interface AgriContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSet;
  
  demoMode: boolean;
  setDemoMode: (val: boolean) => void;
  
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  weather: WeatherInfo;
  setWeather: (w: WeatherInfo) => void;
  loadLocationWeather: (locationName: string) => Promise<void>;
  
  crops: CropItem[];
  addCrop: (crop: Omit<CropItem, 'id'>) => void;
  
  history: CropDiagnosis[];
  saveDiagnosisToHistory: (diag: CropDiagnosis) => void;
  
  currentDiagnosis: CropDiagnosis | null;
  setCurrentDiagnosis: (diag: CropDiagnosis | null) => void;
  
  selectedDemoScenarioId: string | null;
  setSelectedDemoScenarioId: (id: string | null) => void;
  
  // Hackathon demo tour stepper
  isDemoTourActive: boolean;
  demoTourStep: number;
  startDemoTour: () => void;
  nextDemoStep: () => void;
  closeDemoTour: () => void;
  
  smartAlerts: SmartAlert[];
}

const AgriContext = createContext<AgriContextType | undefined>(undefined);

export const AgriProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('landing');
  
  const [weather, setWeather] = useState<WeatherInfo>(MOCK_WEATHER_LOCATIONS['Vijayawada']);
  const [crops, setCrops] = useState<CropItem[]>(INITIAL_CROPS);
  
  // Load analysis history from localStorage if available
  const [history, setHistory] = useState<CropDiagnosis[]>(() => {
    try {
      const saved = localStorage.getItem('agri_shield_history');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read history from local storage');
    }
    // Default initial diagnosis item in history
    return [DEMO_SCENARIOS[0].diagnosis];
  });

  const [currentDiagnosis, setCurrentDiagnosis] = useState<CropDiagnosis | null>(DEMO_SCENARIOS[0].diagnosis);
  const [selectedDemoScenarioId, setSelectedDemoScenarioId] = useState<string | null>('demo-tomato-early-blight');
  
  const [isDemoTourActive, setIsDemoTourActive] = useState<boolean>(false);
  const [demoTourStep, setDemoTourStep] = useState<number>(1);
  
  const [smartAlerts] = useState<SmartAlert[]>(SMART_ALERTS);

  const t = translations[language];

  // Save history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('agri_shield_history', JSON.stringify(history));
    } catch (e) {
      console.warn('Could not save history to local storage');
    }
  }, [history]);

  const loadLocationWeather = async (locationName: string) => {
    const key = Object.keys(MOCK_WEATHER_LOCATIONS).find(
      (k) => k.toLowerCase() === locationName.toLowerCase()
    );
    if (key && MOCK_WEATHER_LOCATIONS[key]) {
      setWeather(MOCK_WEATHER_LOCATIONS[key]);
    } else {
      setWeather({
        locationName,
        state: 'Agritech Zone',
        temperature: 29,
        condition: 'Partly Cloudy',
        humidity: 73,
        rainProbability: 30,
        windSpeed: 12,
        uvIndex: 6,
        isSimulated: true,
        lastUpdated: 'Live sync 1 min ago',
        forecast: MOCK_WEATHER_LOCATIONS['Vijayawada'].forecast
      });
    }
  };

  const addCrop = (newCrop: Omit<CropItem, 'id'>) => {
    const item: CropItem = {
      ...newCrop,
      id: `crop-${Date.now()}`
    };
    setCrops((prev) => [item, ...prev]);
  };

  const saveDiagnosisToHistory = (diag: CropDiagnosis) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.id !== diag.id);
      return [diag, ...filtered];
    });
  };

  const startDemoTour = () => {
    setIsDemoTourActive(true);
    setDemoTourStep(1);
    setActiveTab('doctor');
    setSelectedDemoScenarioId('demo-tomato-early-blight');
  };

  const nextDemoStep = () => {
    setDemoTourStep((prev) => {
      const next = prev + 1;
      if (next === 2) {
        // Step 2: Crop selected
        setSelectedDemoScenarioId('demo-tomato-early-blight');
      } else if (next === 3) {
        // Step 3: Analysis
      } else if (next === 4) {
        // Step 4: Diagnosis view
      } else if (next === 5) {
        // Step 5: Weather analysis
        setActiveTab('weather');
      } else if (next === 6) {
        // Step 6: Action window
        setActiveTab('doctor');
      } else if (next > 7) {
        setIsDemoTourActive(false);
        return 1;
      }
      return next;
    });
  };

  const closeDemoTour = () => {
    setIsDemoTourActive(false);
    setDemoTourStep(1);
  };

  return (
    <AgriContext.Provider
      value={{
        language,
        setLanguage,
        t,
        demoMode,
        setDemoMode,
        activeTab,
        setActiveTab,
        weather,
        setWeather,
        loadLocationWeather,
        crops,
        addCrop,
        history,
        saveDiagnosisToHistory,
        currentDiagnosis,
        setCurrentDiagnosis,
        selectedDemoScenarioId,
        setSelectedDemoScenarioId,
        isDemoTourActive,
        demoTourStep,
        startDemoTour,
        nextDemoStep,
        closeDemoTour,
        smartAlerts
      }}
    >
      {children}
    </AgriContext.Provider>
  );
};

export const useAgri = () => {
  const context = useContext(AgriContext);
  if (!context) {
    throw new Error('useAgri must be used within an AgriProvider');
  }
  return context;
};
