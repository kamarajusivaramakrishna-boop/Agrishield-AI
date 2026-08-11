import { ActionWindow, WeatherInfo, SeverityLevel } from '../types/agri';

export const calculateBestActionWindow = (
  diseaseName: string,
  severity: SeverityLevel,
  weather: WeatherInfo
): ActionWindow => {
  const rain = weather.rainProbability;
  const humidity = weather.humidity;
  const wind = weather.windSpeed;

  let recommendedTime = 'Tomorrow, 7:00 AM – 10:00 AM';
  let dateLabel = 'Tomorrow Morning';
  let timeWindow = '7:00 AM - 10:00 AM';
  let reasoning = '';
  let weatherRiskLevel: SeverityLevel = 'low';
  let weatherRiskNote = '';

  if (rain > 50) {
    recommendedTime = 'Tomorrow, 7:00 AM – 10:00 AM';
    dateLabel = 'Tomorrow Morning';
    timeWindow = '7:00 AM - 10:00 AM';
    weatherRiskLevel = 'high';
    weatherRiskNote = `Rain probability is high (${rain}%). Avoid applying foliar treatments right before rain as water will wash off treatments into soil.`;
    reasoning = `High rainfall probability (${rain}%) expected today. Tomorrow morning offers a dry window with calm wind (${wind} km/h) for field maintenance and pruning.`;
  } else if (humidity > 75) {
    recommendedTime = 'Tomorrow, 6:30 AM – 9:30 AM';
    dateLabel = 'Tomorrow Early Morning';
    timeWindow = '6:30 AM - 9:30 AM';
    weatherRiskLevel = 'moderate';
    weatherRiskNote = `High humidity (${humidity}%) increases fungal spore growth risk. Ensure leaves dry thoroughly after any treatment.`;
    reasoning = `High morning humidity (${humidity}%) requires prompt action once leaf dew evaporates. Early morning hours prevent solar burn while leaf surfaces dry out quickly in sunshine.`;
  } else if (wind > 15) {
    recommendedTime = 'Today, 5:00 PM – 7:00 PM';
    dateLabel = 'Today Evening';
    timeWindow = '5:00 PM - 7:00 PM';
    weatherRiskLevel = 'moderate';
    weatherRiskNote = `Wind speed is elevated (${wind} km/h). Strong wind causes spray drift away from target leaves.`;
    reasoning = `Wind speed (${wind} km/h) is currently high. Evening hours will see calmer wind speed (<10 km/h), making field inspection and organic spray adherence far more effective.`;
  } else {
    recommendedTime = 'Tomorrow, 7:00 AM – 10:00 AM';
    dateLabel = 'Tomorrow Morning';
    timeWindow = '7:00 AM - 10:00 AM';
    weatherRiskLevel = 'low';
    weatherRiskNote = 'Favorable weather conditions. Low rain and moderate wind predicted.';
    reasoning = `Low rainfall risk (${rain}%), moderate temperature (${weather.temperature}°C), and gentle breeze (${wind} km/h) create an optimal window for field inspection, diseased foliage pruning, and organic bio-control applications.`;
  }

  return {
    recommendedTime,
    dateLabel,
    timeWindow,
    reasoning,
    weatherRiskLevel,
    weatherRiskNote
  };
};
