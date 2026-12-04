
# WeatherApp

## Project Description

WeatherApp is a responsive weather application developed using React. It allows users to check live weather information for different cities around the world.

The application displays temperature, humidity, wind speed and weather conditions.

## Features

- Live weather information.
- Six different city options.
- Celsius and Fahrenheit temperature conversion.
- Dark and Light theme options.
- Theme and temperature preferences saved using Local Storage.
- Home, About and Contact pages.
- Responsive design for different screen sizes.

## Technologies Used

- React.js
- JavaScript
- HTML5
- CSS3
- React Router DOM
- OpenWeatherMap API
- Local Storage

## API Used

This project uses the OpenWeatherMap Current Weather API to retrieve live weather information.

Website: https://openweathermap.org/api

## Installation and Setup

### 1. Clone the project

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API Key

Create a `.env` file in the project root folder.

Add your API key:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

Do not upload your real API key to GitHub.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal.

## Project Structure

```text
weather-app/
│
├── public/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── services/
│   │   └── weatherApi.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

## Author

Name: Dharmendra Sah

Course: BIT

Project: Weather Application
