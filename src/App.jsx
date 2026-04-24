import React, { useState, useEffect } from 'react';
import { Search, MapPin, Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Wind, Droplets, Moon } from 'lucide-react';
import './App.css';

// Map WMO weather codes to icons and descriptions
const getWeatherDetails = (code) => {
  if (code === 0) return { icon: <Sun size={48} />, desc: 'Clear sky' };
  if (code === 1 || code === 2 || code === 3) return { icon: <Cloud size={48} />, desc: 'Partly cloudy' };
  if (code === 45 || code === 48) return { icon: <Cloud size={48} />, desc: 'Fog' };
  if (code >= 51 && code <= 67) return { icon: <CloudRain size={48} />, desc: 'Rain' };
  if (code >= 71 && code <= 77) return { icon: <CloudSnow size={48} />, desc: 'Snow' };
  if (code >= 80 && code <= 82) return { icon: <CloudRain size={48} />, desc: 'Rain showers' };
  if (code >= 85 && code <= 86) return { icon: <CloudSnow size={48} />, desc: 'Snow showers' };
  if (code >= 95) return { icon: <CloudLightning size={48} />, desc: 'Thunderstorm' };
  return { icon: <Sun size={48} />, desc: 'Clear sky' };
};

const getBackgroundEffect = (code, isDay) => {
  if (code === 0) return isDay ? <Sun className="bg-effect-icon" /> : <Moon className="bg-effect-icon" />;
  if (code >= 1 && code <= 3) return <Cloud className="bg-effect-icon" />;
  if (code === 45 || code === 48) return <Cloud className="bg-effect-icon" />;
  if (code >= 51 && code <= 67) return <CloudRain className="bg-effect-icon" />;
  if (code >= 71 && code <= 77) return <CloudSnow className="bg-effect-icon" />;
  if (code >= 80 && code <= 82) return <CloudRain className="bg-effect-icon" />;
  if (code >= 85 && code <= 86) return <CloudSnow className="bg-effect-icon" />;
  if (code >= 95) return <CloudLightning className="bg-effect-icon" />;
  return isDay ? <Sun className="bg-effect-icon" /> : <Moon className="bg-effect-icon" />;
};

const getDayName = (dateString, isToday = false) => {
  if (isToday) return 'Today';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { weekday: 'long' });
};

function App() {
  const [query, setQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [location, setLocation] = useState({ name: 'London, GB', lat: 51.5085, lon: -0.1257 });
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Search for cities
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length < 2) {
        setSearchResults([]);
        return;
      }
      try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=5&language=en&format=json`);
        if (!res.ok) throw new Error('Failed to fetch cities');
        const data = await res.json();
        setSearchResults(data.results || []);
      } catch (err) {
        console.error(err);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // Fetch weather for selected location
  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Failed to fetch weather data');
        const data = await res.json();
        setWeatherData(data);
      } catch (err) {
        setError(err.message || 'An error occurred while fetching weather data.');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [location]);

  useEffect(() => {
    if (weatherData) {
      const code = weatherData.current.weather_code;
      const isDay = weatherData.current.is_day === 1;
      
      let weatherStr = 'clear';
      if (code >= 1 && code <= 3) weatherStr = 'cloudy';
      if (code === 45 || code === 48) weatherStr = 'cloudy'; 
      if (code >= 51 && code <= 67) weatherStr = 'rainy';
      if (code >= 71 && code <= 77) weatherStr = 'snowy';
      if (code >= 80 && code <= 82) weatherStr = 'rainy';
      if (code >= 85 && code <= 86) weatherStr = 'snowy';
      if (code >= 95) weatherStr = 'rainy'; 
      
      document.body.className = `theme-${isDay ? 'day' : 'night'}-${weatherStr}`;
    } else {
      document.body.className = '';
    }
  }, [weatherData]);

  const handleSelectCity = (city) => {
    setLocation({
      name: `${city.name}${city.admin1 ? `, ${city.admin1}` : ''}, ${city.country_code}`,
      lat: city.latitude,
      lon: city.longitude
    });
    setQuery('');
    setSearchResults([]);
  };

  return (
    <>
      {weatherData && (
        <div className="bg-effect-container">
          {getBackgroundEffect(weatherData.current.weather_code, weatherData.current.is_day === 1)}
        </div>
      )}
      <div className="weather-app">
        <div className="app-header">
          <h2>Aero</h2>
        </div>
        <div className="search-container">
        <Search size={20} className="search-icon" />
        <input 
          type="text" 
          className="search-input" 
          placeholder="Search city..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((city) => (
              <div 
                key={city.id} 
                className="search-result-item"
                onClick={() => handleSelectCity(city)}
              >
                {city.name}{city.admin1 ? `, ${city.admin1}` : ''}, {city.country_code}
              </div>
            ))}
          </div>
        )}
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading && !error && (
        <div className="loading-container">
          Loading weather data...
        </div>
      )}

      {!loading && !error && weatherData && (
        <div className="weather-content">
          <div className="current-weather">
            <div className="location">
              <MapPin size={20} />
              {location.name}
            </div>
            {getWeatherDetails(weatherData.current.weather_code).icon}
            <div className="temperature">
              {Math.round(weatherData.current.temperature_2m)}<span>°{weatherData.current_units.temperature_2m.replace('°', '')}</span>
            </div>
            <div className="description">
              {getWeatherDetails(weatherData.current.weather_code).desc}
            </div>
          </div>

          <div className="details-grid">
            <div className="detail-item">
              <Droplets size={24} className="detail-icon" />
              <div className="detail-info">
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{weatherData.current.relative_humidity_2m}%</span>
              </div>
            </div>
            <div className="detail-item">
              <Wind size={24} className="detail-icon" />
              <div className="detail-info">
                <span className="detail-label">Wind</span>
                <span className="detail-value">{weatherData.current.wind_speed_10m} {weatherData.current_units.wind_speed_10m}</span>
              </div>
            </div>
          </div>

          <div className="forecast-section">
            <h3>7-Day Forecast</h3>
            <div className="forecast-list">
              {weatherData.daily.time.map((time, index) => (
                <div key={time} className="forecast-item">
                  <div className="forecast-day">
                    {getDayName(time, index === 0)}
                  </div>
                  <div className="forecast-icon">
                    {React.cloneElement(getWeatherDetails(weatherData.daily.weather_code[index]).icon, { size: 24 })}
                  </div>
                  <div className="forecast-temps">
                    <span className="max">{Math.round(weatherData.daily.temperature_2m_max[index])}°</span>
                    <span className="min">{Math.round(weatherData.daily.temperature_2m_min[index])}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

export default App;
