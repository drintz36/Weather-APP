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
        const main = day.main ? day.main.toLowerCase() : "";

        if (main === "clouds") image = clouds;
        if (main === "clear") image = clear;
        if (main === "drizzle") image = drizzle;
        if (main === "rain") image = rain;
        if (main === "thunderstorm") image = thunderstorm;
        if (main === "snow") image = snow;
        if (main === "atmosphere") image = atmosphere;

        return (
          <div key={index} className="text-center mt-3">
            <div className="font-bold">{day.day}</div>
            <img
              src={image}
              alt={day.main}
              className="mx-auto my-1 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 object-contain"
            />
            <div>{day.temp}°C</div>
          </div>
        );
      })}
    </div>
  );
}
