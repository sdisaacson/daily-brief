import { useState, useEffect } from 'react';

// National Weather Service API for Salem, NH (03079)
// Coordinates: 42.78°N, 71.20°W
const NWS_API = 'https://api.weather.gov';
const LAT = 42.78;
const LON = -71.20;

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function loadWeather() {
      try {
        // Step 1: Get grid point
        const pointRes = await fetch(`${NWS_API}/points/${LAT},${LON}`);
        if (!pointRes.ok) throw new Error('Weather location lookup failed');
        const pointData = await pointRes.json();

        // Step 2: Get forecast
        const forecastUrl = pointData.properties?.forecast;
        if (!forecastUrl) throw new Error('No forecast URL available');

        const forecastRes = await fetch(forecastUrl);
        if (!forecastRes.ok) throw new Error('Forecast fetch failed');
        const forecastData = await forecastRes.json();

        const periods = forecastData.properties?.periods || [];
        const current = periods[0];

        if (!current) throw new Error('No forecast periods available');

        // Step 3: Get alerts
        const alertRes = await fetch(
          `${NWS_API}/alerts/active?point=${LAT},${LON}`
        );
        const alertData = alertRes.ok ? await alertRes.json() : { features: [] };
        const alerts = alertData.features || [];

        if (!cancelled) {
          setWeather({
            current: {
              temperature: current.temperature,
              unit: current.temperatureUnit,
              condition: current.shortForecast,
              detailedForecast: current.detailedForecast,
              wind: current.windSpeed,
              humidity: current.relativeHumidity?.value,
              icon: current.icon,
              isDaytime: current.isDaytime,
            },
            forecast: periods.slice(1, 6).map(p => ({
              name: p.name,
              temp: p.temperature,
              unit: p.temperatureUnit,
              condition: p.shortForecast,
              icon: p.icon,
            })),
            alerts: alerts.map(a => ({
              event: a.properties.event,
              severity: a.properties.severity,
              description: a.properties.description,
            })),
            location: 'Salem, NH',
            updated: new Date().toLocaleTimeString(),
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          // Fallback to mock data
          setWeather({
            current: {
              temperature: 78,
              unit: 'F',
              condition: 'Partly Cloudy',
              detailedForecast: 'Partly cloudy with a high near 78. Light wind.',
              wind: '5 mph',
              humidity: 65,
              isDaytime: true,
            },
            forecast: [
              { name: 'Tonight', temp: 62, unit: 'F', condition: 'Mostly Clear' },
              { name: 'Tomorrow', temp: 82, unit: 'F', condition: 'Sunny' },
              { name: 'Tomorrow Night', temp: 64, unit: 'F', condition: 'Partly Cloudy' },
              { name: 'Friday', temp: 85, unit: 'F', condition: 'Mostly Sunny' },
              { name: 'Friday Night', temp: 66, unit: 'F', condition: 'Clear' },
            ],
            alerts: [],
            location: 'Salem, NH',
            updated: new Date().toLocaleTimeString(),
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadWeather();
    return () => { cancelled = true; };
  }, []);

  return { weather, loading, error };
}
