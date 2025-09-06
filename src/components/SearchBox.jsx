import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";

function SearchBox({ onSelectCity }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) return setResults([]);

    const fetchCities = async () => {
      try {
        const response = await axios.get(
          `https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=5`
        );
        setResults(response.data.results || []);
      } catch (error) {
        console.error("Error fetching city data:", error);
      }
    };

    fetchCities();
  }, [query]);

  const handleSelect = async (city) => {
    if (!city || !city.latitude || !city.longitude) {
      console.error("Invalid city or coordinates");
      return;
    }

    try {
      const lat = city.latitude;
      const lon = city.longitude;

      const currentWeatherResp = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );
      const currentWeather = currentWeatherResp.data.current_weather;

      const dailyForecastResp = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_max,temperature_2m_min,weathercode,precipitation_sum&timezone=auto`
      );
      const dailyForecast = dailyForecastResp.data.daily;

      const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
      const hourlyForecastResp = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&hourly=temperature_2m,weathercode,windspeed_10m,relative_humidity_2m&start=${today}T00:00:00Z&end=${today}T23:59:59Z&timezone=auto`
      );
      const hourlyForecast = hourlyForecastResp.data.hourly;

      const fullData = {
        id: city.id,
        name: city.name,
        country: city.country,
        admin1: city.admin1,
        latitude: city.latitude,
        longitude: city.longitude,
        timezone: city.timezone,
        currentWeather: {
          temperature: currentWeather?.temperature,
          windSpeed: currentWeather?.windspeed,
          windDirection: currentWeather?.winddirection,
          weatherCode: currentWeather?.weathercode,
        },
        dailyForecast,
        hourlyForecast,
      };

      if (onSelectCity) onSelectCity(fullData);

      setQuery(city.name);
      setResults([]);
    } catch (error) {
      console.error("Error fetching weather data:", error);
    }
  };

  return (
    <div className="relative w-[400px] mt-10">
      <div className="flex items-center gap-1">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a place..."
          className="text-white bg-gray-600 px-4 py-2 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
        />
        <button
          onClick={() => results[0] && handleSelect(results[0])}
          className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition"
        >
          <FiSearch size={18} />
          Search
        </button>
      </div>

      {/* دراپ‌داون نتایج */}
      {results.length > 0 && (
        <ul className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-auto z-20">
          {results.map((city) => (
            <li
              key={city.id}
              className="p-2 hover:bg-blue-100 cursor-pointer"
              onClick={() => handleSelect(city)}
            >
              {city.name}, {city.admin1}, {city.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBox;
