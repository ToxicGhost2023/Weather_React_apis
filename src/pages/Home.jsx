// import { useState } from "react";
import { useState } from "react";
import DailyForCast from "../components/DailyForCast";
import DayList from "../components/DayList";
import DetailsWeather from "../components/DetailsWeather";
import WeatherMenu from "../components/Menu";
import SearchBox from "../components/SearchBox";
import ShowCityDetails from "../components/ShowCityDetails";

function Home() {
  const [selectedCity, setSelectedCity] = useState(null);

  console.log(selectedCity, "❤️❤️❤️");
  return (
    <div className=" min-h-screen">
      <header className="App-header flex justify-between items-center">
        <div className="mt-[30px]">
          <img className="w-[150px]" src="./images/logo.svg" alt="Logo" />
        </div>
        <div className="mt-[30px] text-white">
          <WeatherMenu />
        </div>
      </header>
      <main className="flex flex-col mt-[50px] justify-center items-center h-[20vh] text-center">
        <h1 className="text-white text-4xl font-bold font-serif">
          How's the sky looking today?
        </h1>
        <SearchBox onSelectCity={setSelectedCity} />
      </main>

      <section className="flex flex-cols-1 md:flex-cols-2 gap-12 mt-10 mb-10">
        <div className="flex flex-col gap-4">
          <ShowCityDetails selectedCity={selectedCity} />
          <DetailsWeather selectedCity={selectedCity} />
          <DailyForCast selectedCity={selectedCity} />
        </div>
        <div className="flex ">
          <DayList selectedCity={selectedCity} />
        </div>
      </section>
    </div>
  );
}

export default Home;
