import HeroSection from "./components/HeroSection";
import ClockWidget from "./components/ClockWidget";
import WeatherCard from "./components/WeatherCard";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: "900px", // more breathing room
        margin: "0 auto",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "40px", // spacing between sections
      }}
    >
      <HeroSection />

      {/* GRID SECTION */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
          gap: "35px",
          justifyItems: "center",
          alignItems: "start",

          // responsiveness
          width: "100%",
        }}
      >
        <ClockWidget />
        <WeatherCard />
      </div>

      {/* TASK LIST FULL WIDTH */}
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          padding: "0 10px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "900px",
          }}
        >
          <TaskList />
        </div>
      </div>
    </div>
  );
}

export default App;
