import { useState } from "react";
import { Header } from "@/components/weather/Header";
import { SearchBar } from "@/components/weather/SearchBar";
import { CurrentWeather } from "@/components/weather/CurrentWeather";
import { HourlyForecast } from "@/components/weather/HourlyForecast";
import { ForecastSection } from "@/components/weather/ForecastSection";
import { getWeatherData, CityWeather } from "@/data/mockWeatherData";
import { toast } from "sonner";

const Index = () => {
  const [weatherData, setWeatherData] = useState<CityWeather>(getWeatherData("Paris"));

  const handleSearch = (city: string) => {
    const data = getWeatherData(city);
    setWeatherData(data);
    toast.success(`Météo mise à jour pour ${data.city}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-96 h-96 rounded-full bg-primary/3 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 w-72 h-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative container max-w-4xl mx-auto px-4">
        <Header />

        <main className="py-8 space-y-8">
          {/* Hero Section */}
          <section className="text-center space-y-6 py-4">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                Quelle météo aujourd'hui ?
              </h1>
              <p className="text-muted-foreground max-w-md mx-auto">
                Recherchez une ville pour consulter les prévisions météo détaillées
              </p>
            </div>
            
            <SearchBar 
              onSearch={handleSearch} 
              className="mx-auto"
            />

            {/* Quick city suggestions */}
            <div className="flex flex-wrap justify-center gap-2">
              {["Paris", "Lyon", "Marseille"].map((city) => (
                <button
                  key={city}
                  onClick={() => handleSearch(city)}
                  className="px-4 py-2 text-sm rounded-full bg-secondary hover:bg-secondary/80 text-secondary-foreground transition-colors"
                >
                  {city}
                </button>
              ))}
            </div>
          </section>

          {/* Current Weather */}
          <CurrentWeather
            city={weatherData.city}
            country={weatherData.country}
            temperature={weatherData.current.temperature}
            feelsLike={weatherData.current.feelsLike}
            condition={weatherData.current.condition}
            conditionText={weatherData.current.conditionText}
            humidity={weatherData.current.humidity}
            windSpeed={weatherData.current.windSpeed}
            visibility={weatherData.current.visibility}
          />

          {/* Hourly Forecast */}
          <HourlyForecast hourlyData={weatherData.hourly} />

          {/* 5-Day Forecast */}
          <ForecastSection forecasts={weatherData.forecast} />
        </main>

        {/* Footer */}
        <footer className="py-8 text-center">
          <p className="text-sm text-muted-foreground">
            SkyView © 2024 • Données météo simulées
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
