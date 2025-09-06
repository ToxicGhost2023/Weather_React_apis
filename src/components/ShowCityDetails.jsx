import React, { useState, useEffect } from "react";
import axios from "axios";

function ShowCityDetails({ selectedCity }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const lat = selectedCity?.latitude;
  const lon = selectedCity?.longitude;
  const city = selectedCity?.name;

  useEffect(() => {
    if (!lat || !lon) return;

    const fetchWeather = async () => {
      try {
        const res = await axios.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`
        );
        setWeather(res.data.current_weather);
      } catch (err) {
        console.error("Error fetching weather:", err);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [lat, lon]);

  if (loading) return <div>Loading...</div>;
  if (!weather) return <div>No data</div>;

  const getWeatherIcon = (code) => {
    if (code === 0) return "./images/icon-sunny.webp";
    if ([1, 2, 3].includes(code)) return "./images/icon-cloudy.webp";
    if ([45, 48].includes(code)) return "./images/icon-fog.webp";
    if ([51, 53, 55].includes(code)) return "./images/icon-rain.webp";
    return "./images/icon-sunny.webp";
  };

  // تاریخ امروز
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="relative w-xl">
      <img
        src="./images/bg-today-large.svg"
        alt="Weather Background"
        className="w-full h-auto rounded-2xl shadow-lg"
      />

      <section className="absolute inset-0 flex flex-col md:flex-row items-center justify-between text-white p-6 bg-black/40 rounded-2xl">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h2 className="text-3xl font-bold drop-shadow-lg">{city}</h2>
          <p className="text-lg opacity-90">{today}</p>
        </div>
        <div className="flex items-center gap-4">
          <img
            src={getWeatherIcon(weather.weathercode)}
            alt="Weather Icon"
            className="w-[80px] h-[80px]"
          />
          <p className="text-5xl font-semibold drop-shadow-lg">
            {weather.temperature}°C
          </p>
        </div>
      </section>
    </div>
  );
}

export default ShowCityDetails;
