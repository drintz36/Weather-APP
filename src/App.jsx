import { useState } from "react";
import Searchbar from "./components/Searchbar";
import CurrentDay from "./components/CurrentDay";
import Forecast from "./components/Forecast";

const API_KEY = "200a79d8bbd407860de026805284bfc7";

export default function App() {
  const [cityInput, setCityInput] = useState("");

  const [currentWeather, setCurrentWeather] = useState({
    city: "Phnom Penh",
    temp: 25,
    main: "Clear",
    description: "clear sky",
  });

  const [forecast, setForecast] = useState([
    { day: "Tue", main: "Clouds", temp: 24 },
    { day: "Wed", main: "Clear", temp: 27 },
    { day: "Thu", main: "Clear", temp: 25 },
    { day: "Fri", main: "Rain", temp: 23 },
    { day: "Sat", main: "Clear", temp: 28 },
    { day: "Sun", main: "Clear", temp: 26 },
  ]);

  async function fetchCurrentWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
    const res = await fetch(url);
    return res.json();
  }

  async function fetchForecast(city) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;
    const res = await fetch(url);
    return res.json();
  }

  async function getWeather() {
    if (!cityInput) return;
    const data = await fetchCurrentWeather(cityInput);

    if (data.cod === 200) {
      setCurrentWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        main: data.weather[0].main,
        description: data.weather[0].description,
      });

      try {
        const fData = await fetchForecast(cityInput);

        if (fData.cod === "200") {
          const chosenPerDate = {};

          for (const item of fData.list) {
            const [datePart, timePart] = item.dt_txt.split(" ");

            if (!chosenPerDate[datePart]) {
              chosenPerDate[datePart] = item;
            }
            if (timePart === "12:00:00") {
              chosenPerDate[datePart] = item;
            }
          }

          const dates = Object.keys(chosenPerDate).slice(0, 6); // 6 days include currentday
          const daily = [];

          for (const d of dates) {
            const it = chosenPerDate[d];
            daily.push({
              day: new Date(it.dt_txt).toLocaleDateString("en-US", {
                weekday: "short",
              }),
              main: it.weather[0].main,
              temp: Math.round(it.main.temp),
            });
          }
          if (daily.length) setForecast(daily);
        }
      } catch (err) {
        console.error("Could not load forecast:", err);
      }
    } else {
      // If the API didn't find 
      alert("City not found");
    }
  }

  return (
    <div className="flex flex-col items-center p-6">
      {/* search city */}
      <Searchbar
        value={cityInput}
        onChange={(e) => setCityInput(e.target.value)}
        onEnter={getWeather}
      />

      {/* current day */}
      <CurrentDay weather={currentWeather} />

      {/* 6day */}
      <Forecast forecast={forecast} />
    </div>
  );
}
