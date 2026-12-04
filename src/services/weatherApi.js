
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeather(city) {
  if (!API_KEY) {
    throw new Error("Weather API key is missing. Check your .env file.");
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

  const response = await fetch(url);
  const data = await response.json();

  if (!response.ok) {
    console.error("Weather API Error:", data);
    throw new Error(data.message || "Unable to fetch weather data.");
  }

  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    humidity: data.main.humidity,
    condition: data.weather[0].description,
    windSpeed: data.wind.speed,
    icon: data.weather[0].icon,
  };
}
