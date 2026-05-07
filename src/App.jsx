import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastList from "./components/ForecastList";
import Loading from "./components/Loading";
import "./App.css";
import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const API_HOST = import.meta.env.VITE_WEATHER_API_HOST;

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null)
  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(false)

  const [error, setError] = useState(null); // Adicionei um estado para lidarmos com o erro

useEffect(() => {
    async function fetchByCoordinates(lat, lon) {
      try {
        const response = await fetch(
          `https://api.hgbrasil.com/weather?format=json-cors&key=${API_KEY}&lat=${lat}&lon=${lon}`
        );
        const data = await response.json();
        if (data.results) {
          setWeather(data.results);
        } else {
          setError("Não foi possível obter os dados do clima.");
        }
      } catch (err) {
        setError("Erro ao buscar dados do clima." + err);
      } finally {
        setLoading(false);
      }
    }

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          fetchByCoordinates(latitude, longitude);
        },
        (err) => {
          setError("Permissão de localização negada." + err);
          setLoading(false);
        }
      );
    } else {
      setError("Geolocalização não suportada pelo navegador.");
      setLoading(false);
    }
  }, []);

  useEffect(()=> {
    async function fetchWeather(){
      try{
        setLoading(true)
        const response = await fetch(`${API_HOST}&key=${API_KEY}&city_name=${city}`);
        const data = await response.json();
        if(data.results){
          setWeather(data.results);
          setForecast(data.results.forecast.slice(1,4))
        }
      }
      catch(e){
        alert(`Erro ao buscar dados da API: ${e}`);
      }
      finally{
        setLoading(false)
      }
    }
    fetchWeather();
  },[city])

  const searchHandler = (city) => {
    //const city = formData.get('city')
    console.log(city)
    setCity(city)
  }

  return (
    <div className="app-container">
      <SearchBar
        searchHandler={searchHandler}
      />
      {loading ? (
        <Loading />
      ) : error ? (        
          <span>{error}</span>        
      ) : weather ? (
        <>
          <h1>{weather.city}</h1>
          <span>
            Nascer do Sol: {weather.sunrise} | Pôr do Sol: {weather.sunset}
          </span>
          <WeatherCard weather={weather}/>
          <ForecastList forecasts={forecast} />
        </>
      ) : (
        <p>Digite uma cidade para buscar o clima.</p>
      )}
      
    </div>
  );
}

export default App;
