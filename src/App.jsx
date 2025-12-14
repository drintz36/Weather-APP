import { useState } from "react";
import Searchbar from "./components/Searchbar";
import CurrentDay from "./components/CurrentDay";
import Forecast from "./components/Forecast";

export default function App() {
  const [cityInput, setCityInput] = useState("");
  const [weather, setWeather] = useState({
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

  async function getWeather() {
    if (!cityInput) return;

    const API_KEY = "b98fc3802d1a5b604c97d3dc9d1bf4f7";
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${cityInput}&units=metric&appid=${API_KEY}`
    );
    const data = await res.json();

    if (data.cod === 200) {
      
      setWeather({
        city: data.name,
        temp: Math.round(data.main.temp),
        main: data.weather[0].main,
        description: data.weather[0].description,
      });
    } else {
      alert("City not found");
    }
  }

  return (
    <div className="flex flex-col items-center p-6">
      <Searchbar
        value={cityInput}
        onChange={(e) => setCityInput(e.target.value)}
        onEnter={getWeather}
      />
      <CurrentDay weather={weather} />
      <Forecast forecast={forecast} />
    </div>
  );
}
