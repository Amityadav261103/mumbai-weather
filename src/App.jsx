import { useState, useEffect } from 'react';
import './App.css';

// Replace with your actual OpenWeatherMap API key
// const API_KEY = 'dd408640092e79502c68e0ea9360fb82';
const API_KEY = import.meta.env.VITE_WEATHER_KEY;

function App() {
  const [city, setCity] = useState('Mumbai');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isCelsius, setIsCelsius] = useState(true);

  const fetchWeather = async (searchCity) => {
    setLoading(true);
    setError('');
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&units=metric&appid=${API_KEY}`;
      const res = await fetch(url);

      if (res.status === 401) {
        throw new Error('API key missing or not active yet.');
      }
      if (!res.ok) {
        throw new Error('City not found. Try checking the spelling.');
      }

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Mumbai');
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city);
    }
  };

  const formatTemp = (tempC) => {
    if (isCelsius) return `${Math.round(tempC)}°C`;
    return `${Math.round((tempC * 9) / 5 + 32)}°F`;
  };

  return (
    <div className="app">
      <div className="weather-card">
        <div className="header">
          <h1>Weather Check</h1>
          <button
            type="button"
            className="unit-toggle"
            onClick={() => setIsCelsius(!isCelsius)}
          >
            {isCelsius ? 'Switch to °F' : 'Switch to °C'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="search-box">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city (e.g., Malad, Pune)..."
          />
          <button type="submit">Search</button>
        </form>

        {loading && <p className="status">Loading weather...</p>}
        {error && <p className="error">{error}</p>}

        {weather && !loading && (
          <div className="weather-info">
            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
              className="weather-icon"
            />

            <p className="temp">{formatTemp(weather.main.temp)}</p>
            <p className="condition">{weather.weather[0].description}</p>

            <div className="details">
              <div>
                <span>Feels like</span>
                <strong>{formatTemp(weather.main.feels_like)}</strong>
              </div>
              <div>
                <span>Humidity</span>
                <strong>{weather.main.humidity}%</strong>
              </div>
              <div>
                <span>Wind</span>
                <strong>{weather.wind.speed} m/s</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;