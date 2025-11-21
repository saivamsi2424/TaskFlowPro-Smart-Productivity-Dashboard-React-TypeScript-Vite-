import { useState } from "react";
import { motion } from "framer-motion";

const WeatherCard = () => {
  const [city, setCity] = useState("");
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  const apiKey = "431ca8f7dcf256b51695087d0f9b01b4";

  const getWeather = async () => {
    const cleanedCity = city.trim();

    if (cleanedCity.length < 2) {
      setError("Enter a valid city name");
      setData(null);
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cleanedCity}&appid=${apiKey}&units=metric`
      );

      if (!response.ok) {
        setError("City not found!");
        setData(null);
        return;
      }

      const weatherData = await response.json();
      setData(weatherData);
    } catch (err) {
      setError("Something went wrong!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        padding: "20px",
        margin: "40px auto",
        width: "80%",
        maxWidth: "500px",
        backgroundColor:
          document.body.style.backgroundColor === "rgb(17, 24, 39)"
            ? "#1f2937"
            : "#f1f5f9",
        color: document.body.style.color === "white" ? "white" : "black",
        borderRadius: "16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "24px",
          fontWeight: "600",
          marginBottom: "15px",
          color: document.body.style.color === "white" ? "white" : "black",
        }}
      >
        Weather Checker
      </h2>

      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "10px",
            width: "200px",
            borderRadius: "6px",
            border: "1px solid gray",
          }}
        />
        <button
          onClick={getWeather}
          style={{
            padding: "10px 18px",
            borderRadius: "6px",
            border: "none",
            backgroundColor: "#1d4ed8",
            color: "white",
            cursor: "pointer",
          }}
        >
          Get Weather
        </button>
      </div>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      {data && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ marginTop: "20px" }}
        >
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
            alt="weather icon"
            style={{ width: "100px" }}
          />

          <h3 style={{ fontSize: "26px" }}>{data.main.temp}°C</h3>
          <p style={{ fontSize: "18px" }}>{data.weather[0].description}</p>
          <p style={{ marginTop: "10px", opacity: 0.8 }}>
            {data.name}, {data.sys.country}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default WeatherCard;
