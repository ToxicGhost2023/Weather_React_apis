import React, { useEffect, useState } from "react";

export default function DayList({ selectedCity }) {
  const [dayHours, setDayHours] = useState([]);

  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  const getIconFromWeatherCode = () => {
    // ... آیکون مپینگ ...
  };

  // همیشه useEffect فراخوانی شود
  useEffect(() => {
    if (!selectedCity?.hourlyForecast) {
      setDayHours([]);
      return;
    }

    const { hourlyForecast } = selectedCity;

    const hours = hourlyForecast.time
      .map((time, idx) => {
        if (time.startsWith(today)) {
          return {
            time: time.split("T")[1].slice(0, 5),
            temp: `${Math.round(hourlyForecast.temperature_2m[idx])}°C`,
            icon: getIconFromWeatherCode(hourlyForecast.weathercode[idx]),
            windSpeed: hourlyForecast.windspeed_10m[idx],
            humidity: hourlyForecast.relative_humidity_2m[idx],
          };
        }
        return null;
      })
      .filter(Boolean);

    setDayHours(hours);
  }, [selectedCity, today]);

  if (!selectedCity) return null;

  return (
    <div className="bg-gray-700 w-[350px] h-[500px] rounded-lg shadow-md p-4 flex flex-col">
      <h2 className="text-white text-lg font-semibold mb-4">
        Hourly Forecast Today
      </h2>

      <div className="flex flex-col gap-3 overflow-y-auto">
        {dayHours.map((hour, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between bg-gray-600/60 rounded-lg px-4 py-2 text-white hover:bg-gray-500/60 transition-colors"
          >
            <span className="font-medium">{hour.time}</span>
            <span className="flex items-center gap-2">
              {hour.icon}
              <span>{hour.temp}</span>
            </span>
            <span className="text-xs opacity-70">
              💨 {hour.windSpeed} km/h 🌡 {hour.humidity}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
