import atmosphere from "../assets/atmosphere.svg";
import clear from "../assets/clear.svg";
import clouds from "../assets/clouds.svg";
import drizzle from "../assets/drizzle.svg";
import rain from "../assets/rain.svg";
import thunderstorm from "../assets/thunderstorm.svg";
import snow from "../assets/snow.svg";

export default function CurrentDay({ weather }) {
  if (!weather) return null;
  let image = clear;
  const main = weather.main ? weather.main.toLowerCase() : "";

  if (main === "clouds") image = clouds;
  if (main === "clear") image = clear;
  if (main === "drizzle") image = drizzle;
  if (main === "rain") image = rain;
  if (main === "thunderstorm") image = thunderstorm;
  if (main === "snow") image = snow;
  if (main === "atmosphere") image = atmosphere;

  return (
    <div>
      <h2 className="text-xl font-bold text-center">{weather.city}</h2>
      <img src={image} alt={weather.main} className="w-12 mx-auto my-1" />
      <p className="text-2xl text-center">{weather.temp}°C</p>
      <p className="capitalize text-gray-600 text-center">
        {weather.description}
      </p>
    </div>
  );
}
