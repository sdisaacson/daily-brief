import { useWeather } from '../hooks/useWeather';
import { 
  Thermometer, Wind, Droplets, AlertTriangle, 
  Sunrise, Sunset, CloudRain, Sun, Cloud 
} from 'lucide-react';

function WeatherIcon({ condition, isDaytime }) {
  const lower = (condition || '').toLowerCase();
  if (lower.includes('rain') || lower.includes('shower')) return <CloudRain size={48} className="text-[var(--color-primary)]" />;
  if (lower.includes('cloud')) return <Cloud size={48} className="text-[var(--color-secondary)]" />;
  if (lower.includes('sun') || lower.includes('clear')) return <Sun size={48} className="text-[var(--color-accent)]" />;
  return isDaytime ? <Sun size={48} className="text-[var(--color-accent)]" /> : <Cloud size={48} className="text-[var(--color-secondary)]" />;
}

export default function WeatherCard() {
  const { weather, loading } = useWeather();

  if (loading) {
    return (
      <div className="glass-panel rounded-2xl p-6 animate-pulse">
        <div className="h-8 bg-[var(--color-secondary)]/10 rounded-lg w-1/3 mb-4" />
        <div className="h-24 bg-[var(--color-secondary)]/10 rounded-lg mb-4" />
        <div className="grid grid-cols-3 gap-3">
          {[1,2,3].map(i => (
            <div key={i} className="h-16 bg-[var(--color-secondary)]/10 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!weather) return null;

  const { current, forecast, alerts, location, updated } = weather;

  return (
    <div className="glass-panel rounded-2xl p-6 card-hover animate-fade-in-up stagger-1">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Thermometer size={20} className="text-[var(--color-primary)]" />
          <h2 className="text-lg font-bold text-[var(--color-text)]">Weather</h2>
        </div>
        <span className="text-xs text-[var(--color-text)]/50 font-medium">
          {location} · Updated {updated}
        </span>
      </div>

      {/* Current Conditions */}
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10">
          <WeatherIcon condition={current.condition} isDaytime={current.isDaytime} />
        </div>
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-bold text-[var(--color-text)]">
              {current.temperature}°
            </span>
            <span className="text-xl text-[var(--color-text)]/60">{current.unit}</span>
          </div>
          <p className="text-[var(--color-secondary)] font-medium">{current.condition}</p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="bg-[var(--color-background)] rounded-xl p-3 text-center">
          <Wind size={18} className="mx-auto mb-1 text-[var(--color-secondary)]" />
          <p className="text-xs text-[var(--color-text)]/60">Wind</p>
          <p className="text-sm font-semibold">{current.wind}</p>
        </div>
        <div className="bg-[var(--color-background)] rounded-xl p-3 text-center">
          <Droplets size={18} className="mx-auto mb-1 text-[var(--color-primary)]" />
          <p className="text-xs text-[var(--color-text)]/60">Humidity</p>
          <p className="text-sm font-semibold">{current.humidity || 'N/A'}%</p>
        </div>
        <div className="bg-[var(--color-background)] rounded-xl p-3 text-center">
          <Sunrise size={18} className="mx-auto mb-1 text-[var(--color-accent)]" />
          <p className="text-xs text-[var(--color-text)]/60">Day/Night</p>
          <p className="text-sm font-semibold">{current.isDaytime ? 'Day' : 'Night'}</p>
        </div>
      </div>

      {/* Forecast */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]/50 mb-2">
          5-Day Forecast
        </p>
        <div className="grid grid-cols-5 gap-2">
          {forecast.map((f, i) => (
            <div key={i} className="bg-[var(--color-background)] rounded-lg p-2 text-center">
              <p className="text-[10px] text-[var(--color-text)]/60 font-medium truncate">{f.name}</p>
              <p className="text-sm font-bold text-[var(--color-text)]">{f.temp}°</p>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="mt-4 space-y-2">
          {alerts.map((alert, i) => (
            <div 
              key={i} 
              className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-100"
            >
              <AlertTriangle size={16} className="text-red-500 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-red-700">{alert.event}</p>
                <p className="text-xs text-red-600/80">{alert.severity}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
