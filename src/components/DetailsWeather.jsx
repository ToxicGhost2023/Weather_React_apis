import React from "react";
import {
  WiStrongWind,
  WiThermometer,
  WiDirectionUp,
  WiDayCloudy,
} from "react-icons/wi";

function DetailsWeather({ selectedCity }) {
  console.log(selectedCity);

  const details = [
    {
      id: 1,
      title: "Temperature",
      value: selectedCity?.currentWeather?.temperature
        ? `${selectedCity.currentWeather.temperature}°C`
        : "N/A",
      icon: <WiThermometer size={40} />,
    },
    {
      id: 2,
      title: "Wind Speed",
      value: selectedCity?.currentWeather?.windSpeed
        ? `${selectedCity.currentWeather.windSpeed} km/h`
        : "N/A",
      icon: <WiStrongWind size={40} />,
    },
    {
      id: 3,
      title: "Wind Direction",
      value: selectedCity?.currentWeather.windDirection
        ? `${selectedCity.currentWeather.windDirection}°`
        : "N/A",
      icon: <WiDirectionUp size={40} />,
    },
    {
      id: 4,
      title: "Weather Code",
      value: selectedCity?.currentWeather?.weatherCode || "N/A",
      icon: <WiDayCloudy size={40} />,
    },
  ];

  return (
    <div className="grid grid-cols-1 w-[600px] sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-1">
      {details.map((item) => (
        <div
          key={item.id}
          className="flex flex-col w-auto h-[90px] items-center justify-center p-4 rounded-2xl shadow-lg bg-gradient-to-br from-[#010420] to-[#282829] text-white hover:scale-105 hover:border-2 hover:border-blue-800 transition-transform duration-300"
        >
          <div className="mb-1">{item.icon}</div>
          <h3 className="text-[10px] font-semibold">{item.title}</h3>
          <p className="text-lg font-bold text-blue-400">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export default DetailsWeather;
