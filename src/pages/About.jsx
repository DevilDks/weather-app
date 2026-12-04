
function About() {
  return (
    <main className="content-page">
      <section className="page-heading">
        <span className="page-tag">ABOUT OUR PROJECT</span>
        <h1>About WeatherApp</h1>
        <p> weather information, made simple and easy.</p>
      </section>

      <section className="content-card">
        <h2>Welcome to WeatherApp</h2>
        <p>
          WeatherApp is a simple weather application that helps
          users check current weather information for different
          cities around the world.
        </p>

        <p>
          It displays temperature, humidity, wind speed and
          weather conditions using live weather data.
        </p>
      </section>

      <section className="features-grid">
        <div className="feature-card">
          <span>🌍</span>
          <h3>Global Cities</h3>
          <p>Check weather information from different cities.</p>
        </div>

        <div className="feature-card">
          <span>🌡️</span>
          <h3>Live Weather</h3>
          <p>Get current temperature and weather conditions.</p>
        </div>

        <div className="feature-card">
          <span>💧</span>
          <h3>Weather Details</h3>
          <p>View humidity and wind speed information.</p>
        </div>

        <div className="feature-card">
          <span>🎨</span>
          <h3>Theme Options</h3>
          <p>Switch between dark and light display themes.</p>
        </div>
      </section>

      <section className="content-card technology-card">
        <h2>Technologies Used</h2>
        <div className="technology-list">
          <span>React</span>
          <span>JavaScript</span>
          <span>CSS</span>
          <span>React Router</span>
          <span>OpenWeather API</span>
        </div>
      </section>
    </main>
  );
}

export default About;
