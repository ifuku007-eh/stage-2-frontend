import { useState, useEffect } from "react";
import { fetchWeather } from "../api/weather";
import type { WeatherData } from "../api/weather";
import { useDebounce } from "../hooks/debounce";

export function WeatherApp() {
  const [cityInput, setCityInput] = useState<string>("");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const debouncedCity = useDebounce(cityInput, 500);

  function handleOnChange(e: React.ChangeEvent<HTMLInputElement>) {
    setCityInput(e.target.value);
  }

  useEffect(() => {
    if (!debouncedCity.trim()) {
      setWeatherData(null);
      setError("");
      return;
    }

    const getWeather = async () => {
      setLoading(true);
      setError("");
      setWeatherData(null);
      try {
        const data = await fetchWeather(debouncedCity);
        setWeatherData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
      } finally {
        setLoading(false);
      }
    };

    getWeather();
  }, [debouncedCity]);

  return (
    <>
      <h1>Weather APP</h1>
      <input
        type="text"
        placeholder="enter city"
        value={cityInput}
        onChange={handleOnChange}
      />

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {weatherData && !loading && (
        <>
          <h2>
            {weatherData.city}, {weatherData.country}
          </h2>
          <h2>{weatherData.temperature}°C</h2>
          <p>{weatherData.description}</p>
          <p>💧 Kelembaban: {weatherData.humidity}%</p>
          <p>💨 Angin: {weatherData.windSpeed} m/s</p>
          <img
            src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
            alt={weatherData.description}
          />
        </>
      )}
    </>
  );
}
