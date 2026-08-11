import React, { useState } from 'react';
import { useAgri } from '../context/AgriContext';
import { detectUserLocation } from '../services/weatherService';
import { MOCK_WEATHER_LOCATIONS } from '../data/mockData';
import {
  CloudSun,
  MapPin,
  Search,
  Droplets,
  Wind,
  Sun,
  CloudRain,
  Navigation,
  Sparkles,
  Calendar
} from 'lucide-react';

export const WeatherPage: React.FC = () => {
  const { weather, setWeather, loadLocationWeather, t } = useAgri();
  const [searchInput, setSearchInput] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      loadLocationWeather(searchInput.trim());
      setSearchInput('');
    }
  };

  const handleDetectGPS = async () => {
    setIsDetecting(true);
    const data = await detectUserLocation();
    setWeather(data);
    setIsDetecting(false);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header & Location Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
            <CloudSun className="w-3.5 h-3.5 text-amber-400" />
            MICRO-CLIMATE WEATHER TELEMETRY
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">{t.weatherTitle}</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Real-time weather signals to determine treatment timing and rain safety windows.
          </p>
        </div>

        {/* Location selector / Search */}
        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={handleSearch} className="relative flex-1 sm:w-64">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search district / town..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/80 border border-emerald-800/40 text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-emerald-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </form>

          <button
            onClick={handleDetectGPS}
            disabled={isDetecting}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold transition-all"
          >
            <Navigation className={`w-3.5 h-3.5 ${isDetecting ? 'animate-spin' : ''}`} />
            <span>GPS Detect</span>
          </button>
        </div>
      </div>

      {/* Preset Regional Hub Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs text-slate-400 font-semibold shrink-0">Popular Districts:</span>
        {Object.keys(MOCK_WEATHER_LOCATIONS).map((loc) => (
          <button
            key={loc}
            onClick={() => loadLocationWeather(loc)}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all shrink-0 ${
              weather.locationName.toLowerCase().includes(loc.toLowerCase())
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-950'
                : 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 hover:bg-emerald-900'
            }`}
          >
            📍 {loc}
          </button>
        ))}
      </div>

      {/* Hero Weather Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border-2 border-emerald-500/40 shadow-2xl relative overflow-hidden space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-emerald-800/40">
          <div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-400" />
              <h2 className="text-2xl font-black text-white">
                {weather.locationName}, {weather.state}
              </h2>
            </div>
            <p className="text-xs text-emerald-300/80 mt-1 flex items-center gap-2">
              <span>{weather.lastUpdated}</span>
              {weather.isSimulated && (
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold">
                  Demo Telemetry
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-950">
              <Sun className="w-9 h-9 text-slate-950 animate-pulse" />
            </div>
            <div>
              <div className="text-4xl font-black text-white">{weather.temperature}°C</div>
              <div className="text-xs font-bold text-amber-300">{weather.condition}</div>
            </div>
          </div>
        </div>

        {/* Microclimate Telemetry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#092214] border border-emerald-800/40 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
              <Droplets className="w-4 h-4 text-emerald-400" />
              <span>Humidity</span>
            </div>
            <div className="text-2xl font-black text-emerald-300">{weather.humidity}%</div>
            <p className="text-[10px] text-slate-400">
              {weather.humidity > 75 ? '⚠️ High fungal spore risk' : 'Normal moisture range'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#092214] border border-emerald-800/40 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
              <CloudRain className="w-4 h-4 text-blue-400" />
              <span>Rain Probability</span>
            </div>
            <div className="text-2xl font-black text-blue-300">{weather.rainProbability}%</div>
            <p className="text-[10px] text-slate-400">
              {weather.rainProbability > 40 ? 'Moderate rain threat' : 'Safe for field spray'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#092214] border border-emerald-800/40 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
              <Wind className="w-4 h-4 text-amber-400" />
              <span>Wind Speed</span>
            </div>
            <div className="text-2xl font-black text-amber-300">{weather.windSpeed} km/h</div>
            <p className="text-[10px] text-slate-400">
              {weather.windSpeed > 15 ? 'Low drift safety' : 'Gentle breeze'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#092214] border border-emerald-800/40 space-y-1">
            <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
              <Sun className="w-4 h-4 text-yellow-400" />
              <span>UV Index</span>
            </div>
            <div className="text-2xl font-black text-yellow-300">{weather.uvIndex} / 10</div>
            <p className="text-[10px] text-slate-400">Moderate solar exposure</p>
          </div>
        </div>
      </div>

      {/* 5-7 Day Forecast Grid */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-800/40 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-400" />
            7-Day Agricultural Weather Forecast
          </h3>
          <span className="text-xs text-emerald-400 font-semibold">Updated Hourly</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-7 gap-3">
          {weather.forecast.map((day, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-2xl border text-center space-y-2 transition-all ${
                idx === 0
                  ? 'bg-emerald-950/60 border-emerald-400 shadow-md'
                  : 'bg-slate-900/40 border-emerald-900/40 hover:bg-emerald-950/40'
              }`}
            >
              <span className="text-xs font-extrabold text-emerald-300 block">{day.day}</span>
              
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-amber-400 mx-auto flex items-center justify-center">
                {day.icon === 'rain' ? (
                  <CloudRain className="w-5 h-5 text-blue-400" />
                ) : day.icon === 'cloud' ? (
                  <CloudSun className="w-5 h-5 text-slate-300" />
                ) : (
                  <Sun className="w-5 h-5 text-amber-400" />
                )}
              </div>

              <div>
                <p className="text-sm font-black text-white">{day.highTemp}°C</p>
                <p className="text-[10px] text-slate-400">{day.lowTemp}°C</p>
              </div>

              <div className="pt-1 border-t border-emerald-900/40 text-[10px]">
                <span className="text-blue-300 font-bold">{day.rainProb}% rain</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
