import React from 'react';
import { VenueInfo } from '../../types/cricket';
import { CloudSun, CloudRain, Wind, Droplets, MapPin } from 'lucide-react';

interface WeatherWidgetProps {
  venue: VenueInfo;
}

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ venue }) => {
  if (!venue || !venue.weather) return null;

  const { weather } = venue;

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-white text-sm">{venue.name}, {venue.city}</span>
        </div>
        <span className="text-xs text-slate-400 font-semibold">{venue.country}</span>
      </div>

      <div className="flex items-center justify-between pt-1">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CloudSun className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-extrabold text-white font-mono">{weather.tempC}°C</div>
            <div className="text-xs text-slate-400">{weather.condition}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Droplets className="w-3.5 h-3.5 text-blue-400" />
            <span>{weather.humidityPercent}% Hum</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Wind className="w-3.5 h-3.5 text-slate-400" />
            <span>{weather.windKmH} km/h</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300 col-span-2">
            <CloudRain className="w-3.5 h-3.5 text-amber-400" />
            <span>Rain Risk: <strong className="text-emerald-400">{weather.rainProbabilityPercent}%</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
