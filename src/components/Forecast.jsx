import atmosphere from "../assets/atmosphere.svg";
import clear from "../assets/clear.svg";
import clouds from "../assets/clouds.svg";
import drizzle from "../assets/drizzle.svg";
import rain from "../assets/rain.svg";
import thunderstorm from "../assets/thunderstorm.svg";
import snow from "../assets/snow.svg";

export default function Forecast({ forecast }) {
  if (!forecast) return null;

  return (
    <div className="flex justify-center gap-4 mt-6">
      {forecast.map((day, index) => {
        let image = clear;

        if (day.main === "clouds") image = clouds;
        if (day.main === "clear") image = clear;
        if (day.main === "drizzle") image = drizzle;
        if (day.main === "clouds") image = clouds;
        if (day.main === "rain") image = rain;
        if (day.main === "thunderstorm") image = thunderstorm;
        if (day.main === "snow") image = snow;
        if (day.main === "atmosphere") image = atmosphere;

        return (
          <div key={index} className="text-center">
            <div className="font-bold">{day.day}</div>
            <img src={image} alt={day.main} className="w-12 mx-auto my-1" />
            <div>{day.temp}°C</div>
          </div>
        );
      })}
    </div>
  );
}
