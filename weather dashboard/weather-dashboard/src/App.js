import React, { useState } from "react";
import axios from "axios";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = "3370e12f493b79cb481a26d53cf91ea0";

  const getWeather = async () => {

    if (city === "") {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");

    try {

      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      setWeather(response.data);

    } catch (err) {

      console.log(err);
      setError("Failed to fetch weather data");

    } finally {

      setLoading(false);

    }

  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>Weather Dashboard</h1>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div>
          <h2>{weather.name}</h2>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Weather: {weather.weather[0].description}</p>
          <p>Humidity: {weather.main.humidity}%</p>
        </div>
      )}

    </div>
  );
}

export default App;