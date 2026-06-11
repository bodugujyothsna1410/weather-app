import React, { useState } from "react";
import "./weather_app.css";

function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    setError("");
    setLoading(true);

    try {
      const apiKey = "038695c254a14692bc512a76103a333e";
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${apiKey}&units=metric`
      );

      const data = await res.json();

      if (res.ok && data.main) {
        setWeather(data);
      } else {
        setWeather(null);
        setError(data.message || "Unable to find weather for this location.");
      }
    } catch (err) {
      setWeather(null);
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const weatherIconUrl = weather?.weather?.[0]?.icon
    ? `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`
    : "";

  return (
    <div className="weather-app">
      <div className="weather-card">
        <h2 className="weather-title">Weather App</h2>
        <p className="weather-subtitle">
          Search current weather and temperature for any city.
        </p>

        <div className="search-box">
          <input
            className="weather-input"
            type="text"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && getWeather()}
          />
          <button className="weather-button" onClick={getWeather}>
            {loading ? "Searching..." : "Search"}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {weather && weather.main && (
          <div className="weather-info">
            <h3 className="weather-location">
              {weather.name}, {weather.sys?.country}
            </h3>
            <p className="weather-description">
              {weather.weather[0]?.description}
            </p>

            <div className="weather-main">
              {weatherIconUrl && (
                <img
                  className="weather-icon"
                  src={weatherIconUrl}
                  alt={weather.weather[0]?.description}
                />
              )}
              <p className="weather-temp">
                {Math.round(weather.main.temp)}°C
              </p>
            </div>

            <div className="weather-details">
              <div className="weather-detail">
                <strong>Feels like</strong>
                {Math.round(weather.main.feels_like)}°C
              </div>
              <div className="weather-detail">
                <strong>Humidity</strong>
                {weather.main.humidity}%
              </div>
              <div className="weather-detail">
                <strong>Wind</strong>
                {Math.round(weather.wind.speed)} m/s
              </div>
              <div className="weather-detail">
                <strong>Pressure</strong>
                {weather.main.pressure} hPa
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherApp;