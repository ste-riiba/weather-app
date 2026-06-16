const searchForm = document.querySelector("#searchForm");
const cityInput = document.querySelector("#cityInput");
const statusMessage = document.querySelector("#statusMessage");
const weatherResult = document.querySelector("#weatherResult");
const aiBox = document.querySelector("#aiBox");

const cityName = document.querySelector("#cityName");
const weatherDescription = document.querySelector("#weatherDescription");
const temperature = document.querySelector("#temperature");
const feelsLike = document.querySelector("#feelsLike");
const humidity = document.querySelector("#humidity");
const wind = document.querySelector("#wind");
const rain = document.querySelector("#rain");
const aiSuggestion = document.querySelector("#aiSuggestion");

const weatherCodes = {
  0: "Cielo sereno",
  1: "Prevalentemente sereno",
  2: "Parzialmente nuvoloso",
  3: "Coperto",
  45: "Nebbia",
  48: "Nebbia con brina",
  51: "Pioviggine leggera",
  53: "Pioviggine moderata",
  55: "Pioviggine intensa",
  61: "Pioggia leggera",
  63: "Pioggia moderata",
  65: "Pioggia forte",
  71: "Neve leggera",
  73: "Neve moderata",
  75: "Neve forte",
  80: "Rovesci leggeri",
  81: "Rovesci moderati",
  82: "Rovesci violenti",
  95: "Temporale",
  96: "Temporale con grandine leggera",
  99: "Temporale con grandine forte",
};

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) return;

  setLoading(`Cerco il meteo per ${city}...`);

  try {
    const place = await searchCity(city);
    const weather = await getWeather(place.latitude, place.longitude);

    showWeather(place, weather.current);
    showAiSuggestion(weather.current);
    statusMessage.textContent = "Dati aggiornati in tempo reale.";
  } catch (error) {
    weatherResult.classList.add("hidden");
    aiBox.classList.add("hidden");
    statusMessage.textContent = error.message;
  }
});

async function searchCity(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
    city,
  )}&count=1&language=it&format=json`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Errore durante la ricerca della citta.");
  }

  const data = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error("Citta non trovata. Prova con un altro nome.");
  }

  return data.results[0];
}

async function getWeather(latitude, longitude) {
  const response = await fetch(`https://wttr.in/${latitude},${longitude}?format=j1`);

  if (!response.ok) {
    throw new Error(
      "Il servizio meteo non risponde al momento. Riprova tra poco.",
    );
  }

  const data = await response.json();
  return normalizeWttrWeather(data);
}

function normalizeWttrWeather(data) {
  const current = data.current_condition[0];

  return {
    current: {
      temperature_2m: Number(current.temp_C),
      apparent_temperature: Number(current.FeelsLikeC),
      relative_humidity_2m: Number(current.humidity),
      precipitation: Number(current.precipMM),
      weather_code: undefined,
      wind_speed_10m: Number(current.windspeedKmph),
      description: current.weatherDesc[0].value,
    },
  };
}

function showWeather(place, current) {
  const description =
    current.description ??
    weatherCodes[current.weather_code] ??
    "Condizioni non disponibili";

  cityName.textContent = `${place.name}, ${place.country}`;
  weatherDescription.textContent = description;
  temperature.textContent = `${Math.round(current.temperature_2m)}\u00B0`;
  feelsLike.textContent = `${Math.round(current.apparent_temperature)}\u00B0C`;
  humidity.textContent = `${current.relative_humidity_2m}%`;
  wind.textContent = `${Math.round(current.wind_speed_10m)} km/h`;
  rain.textContent = `${current.precipitation} mm`;

  weatherResult.classList.remove("hidden");
}

function showAiSuggestion(current) {
  aiSuggestion.textContent = createAiSuggestion(current);
  aiBox.classList.remove("hidden");
}

function createAiSuggestion(current) {
  const temp = current.temperature_2m;
  const windSpeed = current.wind_speed_10m;
  const precipitation = current.precipitation;
  const code = current.weather_code;

  if (code >= 95) {
    return "Sembra una giornata instabile: meglio evitare spostamenti non necessari e controllare gli aggiornamenti piu tardi.";
  }

  if (precipitation > 0 || (code >= 51 && code <= 82)) {
    return "Porta un ombrello o una giacca impermeabile. L'IA consiglia anche scarpe comode se devi camminare.";
  }

  if (temp >= 30) {
    return "Fa caldo: bevi spesso, cerca zone d'ombra e limita le attivita intense nelle ore centrali.";
  }

  if (temp <= 8) {
    return "Fa freddo: vestiti a strati e copri bene mani e collo, soprattutto se c'e vento.";
  }

  if (windSpeed >= 35) {
    return "Il vento e sostenuto: evita ombrelli leggeri e fai attenzione se usi bici o monopattino.";
  }

  return "Le condizioni sembrano tranquille. Outfit normale, ma tieni d'occhio il meteo se resti fuori molte ore.";
}

function setLoading(message) {
  statusMessage.textContent = message;
  weatherResult.classList.add("hidden");
  aiBox.classList.add("hidden");
}
