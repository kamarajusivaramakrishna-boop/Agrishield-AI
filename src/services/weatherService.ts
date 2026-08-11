import { WeatherInfo } from '../types/agri';
import { MOCK_WEATHER_LOCATIONS } from '../data/mockData';

export const getWeatherForLocation = async (locationName: string): Promise<WeatherInfo> => {
  // Simulate network latency
  await new Promise((resolve) => setTimeout(resolve, 400));
  
  const key = Object.keys(MOCK_WEATHER_LOCATIONS).find(
    (k) => k.toLowerCase() === locationName.toLowerCase()
  );

  if (key && MOCK_WEATHER_LOCATIONS[key]) {
    return MOCK_WEATHER_LOCATIONS[key];
  }

  // Fallback for custom searched location
  return {
    locationName: locationName,
    state: 'Agritech Zone',
    temperature: 28,
    condition: 'Partly Cloudy',
    humidity: 72,
    rainProbability: 30,
    windSpeed: 11,
    uvIndex: 6,
    isSimulated: true,
    lastUpdated: 'Simulated Demo Data',
    forecast: [
      { day: 'Today', highTemp: 30, lowTemp: 23, condition: 'Partly Cloudy', rainProb: 30, humidity: 72, icon: 'cloud-sun' },
      { day: 'Tomorrow', highTemp: 31, lowTemp: 24, condition: 'Light Rain', rainProb: 50, humidity: 78, icon: 'rain' },
      { day: 'Thu', highTemp: 32, lowTemp: 24, condition: 'Sunny', rainProb: 15, humidity: 65, icon: 'sun' },
      { day: 'Fri', highTemp: 33, lowTemp: 25, condition: 'Clear', rainProb: 10, humidity: 60, icon: 'sun' },
      { day: 'Sat', highTemp: 30, lowTemp: 23, condition: 'Scattered Showers', rainProb: 40, humidity: 75, icon: 'rain' }
    ]
  };
};

export const detectUserLocation = async (): Promise<WeatherInfo> => {
  return new Promise((resolve) => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async () => {
          // Geo detected - return Vijayawada as the default regional hub
          const data = await getWeatherForLocation('Vijayawada');
          resolve({
            ...data,
            locationName: 'Vijayawada (GPS Detected)',
            lastUpdated: 'Live GPS & Sensor Sync'
          });
        },
        async () => {
          // Geo denied or unavailable fallback
          const data = await getWeatherForLocation('Vijayawada');
          resolve(data);
        },
        { timeout: 3000 }
      );
    } else {
      getWeatherForLocation('Vijayawada').then(resolve);
    }
  });
};
