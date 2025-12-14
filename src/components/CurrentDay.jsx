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

  if (weather.main === "Clouds") image = clouds;
  if (weather.main === "Clear") image = clear;
  if (weather.main === "Drizzle") image = drizzle;
  if (weather.main === "Clouds") image = clouds;
  if (weather.main === "Rain") image = rain;
  if (weather.main === "Thunderstorm") image = thunderstorm;
  if (weather.main === "Snow") image = snow;
  if (weather.main === "Atmosphere") image = atmosphere;

  return (
    <div>
      <h2 className="text-xl font-bold">{weather.city}</h2>
      <img src={image} alt={weather.main} className="w-24 mx-auto my-2" />
      <p className="text-2xl">{weather.temp}°C</p>
      <p className="capitalize text-gray-600">{weather.description}</p>
    </div>
  );
}
