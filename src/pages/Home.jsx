
import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save and restore temperature preference
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem("temperature-unit") || "C";
  });

  const cities = [
    "Kathmandu",
    "London",
    "New York",
    "Tokyo",
    "Dubai",
    "Delhi",
  ];

  // Fetch weather when the selected city changes
  useEffect(() => {
    async function fetchWeather() {
      try {
        setLoading(true);
        setError("");

        const data = await getWeather(city);
        setWeather(data);
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  // Save temperature preference
  useEffect(() => {
    localStorage.setItem("temperature-unit", unit);
  }, [unit]);

  // Convert Celsius to Fahrenheit
  const displayTemperature =
    weather && unit === "F"
      ? Math.round((weather.temperature * 9) / 5 + 32)
      : weather?.temperature;

  return (
    <div className="weather-page">
      <h1>Weather Dashboard</h1>
      <p>Check live weather information from different cities.</p>

      <div className="city-selector">
        <label htmlFor="city">Select City:</label>

        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >
          {cities.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="temperature-selector">
        <span>Temperature Unit:</span>

        <button
          className={unit === "C" ? "unit-button active" : "unit-button"}
          onClick={() => setUnit("C")}
        >
          °C
        </button>

        <button
          className={unit === "F" ? "unit-button active" : "unit-button"}
          onClick={() => setUnit("F")}
        >
          °F
        </button>
      </div>

      {loading && <p className="loading">Loading weather data...</p>}

      {error && <p className="error">{error}</p>}

      {weather && !loading && (
        <div className="weather-card">
          <h2>
            {weather.city}, {weather.country}
          </h2>

          <img
            src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
            alt={weather.condition}
          />

          <h1>
            {displayTemperature}°{unit}
          </h1>

          <h3>{weather.condition}</h3>

          <div className="weather-details">
            <div>
              <h3>{weather.humidity}%</h3>
              <p>Humidity</p>
            </div>

            <div>
              <h3>{weather.windSpeed} m/s</h3>
              <p>Wind Speed</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
