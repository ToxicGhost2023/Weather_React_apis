import React, { useEffect, useState } from "react";
import {
  WiDaySunny,
  WiDayCloudy,
  WiCloud,
  WiRain,
  WiThunderstorm,
  WiSnow,
} from "react-icons/wi";

const iconMap = {
  sunny: <WiDaySunny size={32} />,
  partly: <WiDayCloudy size={32} />,
  cloud: <WiCloud size={32} />,
  rain: <WiRain size={32} />,
  thunder: <WiThunderstorm size={32} />,
  snow: <WiSnow size={32} />,
};

function formatDateLabel(dateStr) {
  const d = new Date(dateStr);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(d);
}

export default function DailyForecast({ selectedCity }) {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getIconFromWeatherCode = (code) => {
    switch (code) {
      case 0:
        return { icon: "sunny", description: "Clear sky" };
      case 1:
      case 2:
        return { icon: "partly", description: "Mainly clear" };
      case 3:
        return { icon: "cloud", description: "Overcast" };
      case 45:
      case 48:
        return { icon: "cloud", description: "Fog" };
      case 51:
      case 53:
      case 55:
      case 61:
      case 63:
      case 65:
      case 80:
      case 81:
      case 82:
        return { icon: "rain", description: "Rain" };
      case 71:
      case 73:
      case 75:
      case 77:
        return { icon: "snow", description: "Snow" };
      case 95:
      case 96:
      case 99:
        return { icon: "thunder", description: "Thunderstorm" };
      default:
        return { icon: "sunny", description: "Unknown" };
    }
  };

  useEffect(() => {
    const fetchForecast = async () => {
      if (!selectedCity) return;

      setLoading(true);
      setError(null);

      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode&timezone=auto`;

        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();
        const mappedForecast = data.daily.time.map((date, idx) => {
          const weatherCode = data.daily.weathercode[idx];
          const iconData = getIconFromWeatherCode(weatherCode);

          return {
            date,
            tempMax: data.daily.temperature_2m_max[idx],
            tempMin: data.daily.temperature_2m_min[idx],
            pop: data.daily.precipitation_probability_max[idx] / 100,
            icon: iconData.icon,
            description: iconData.description,
          };
        });

        setForecast(mappedForecast);
      } catch (err) {
        console.error("Failed to fetch 7-day forecast:", err);
        setError("Failed to load forecast. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchForecast();
  }, [selectedCity]);

  if (error)
    return (
      <section className="mt-8 text-center text-red-400">
        <h3 className="text-lg font-semibold">{error}</h3>
      </section>
    );

  return (
    <section aria-label="7 day forecast" className="mt-8">
      <h3 className="text-lg font-semibold text-neutral-200 mb-4">
        7-Day Forecast
      </h3>

      {loading ? (
        <div className="text-center text-neutral-400">Loading forecast...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-[1200px] mx-auto">
          {forecast.map((day, idx) => {
            const label = formatDateLabel(day.date);
            const popPercent = Math.round((day.pop ?? 0) * 100);

            return (
              <article
                key={idx}
                className="bg-gradient-to-br from-[#3a0d94] to-[#1c0244] text-white hover:text-yellow-500  hover:z-20 rounded-2xl p-3 flex flex-col  items-center justify-between shadow-md hover:scale-x-125 transition-transform duration-300 cursor-pointer"
              >
                <div className="text-sm opacity-90 mb-2">{label}</div>

                <div className="flex flex-col items-center gap-2">
                  <div className="bg-black/20 p-2 rounded-full">
                    {iconMap[day.icon] ?? iconMap.sunny}
                  </div>

                  <div className="text-center">
                    <div className="text-xl font-bold">
                      {Math.round(day.tempMax)}°C
                    </div>
                    <div className="text-sm opacity-80">
                      min {Math.round(day.tempMin)}°C
                    </div>
                  </div>
                </div>

                <div className="w-full mt-3 flex items-center justify-between text-xs opacity-90">
                  <div className="flex items-center gap-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M6 19a2 2 0 100 4 2 2 0 000-4zm12-1a2 2 0 100 4 2 2 0 000-4zM6 11a2 2 0 100 4 2 2 0 000-4zm12-8a2 2 0 100 4 2 2 0 000-4z" />
                    </svg>
                    <span>{popPercent}%</span>
                  </div>

                  <div className="text-right truncate max-w-[6rem]">
                    {day.description}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
