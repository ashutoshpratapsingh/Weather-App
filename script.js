const apiKey = "184d7c43ec8e30c2e2c8bf43b1be7827";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
const weatherIcon = document.getElementById("weatherIcon");

const weatherCard = document.querySelector(".weather-card");
const errorMessage = document.getElementById("errorMessage");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if(city === ""){
        errorMessage.textContent = "Please enter a city name.";
        weatherCard.style.display = "none";
        return;
    }

    getWeather(city);
});

async function getWeather(city){

    try{

        const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        document.getElementById("loading").style.display = "block";

        const response = await fetch(url);

        if(!response.ok){
            throw new Error("City not found");
        }

        const data = await response.json();

        cityName.textContent =
        data.name.toUpperCase();

        temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

        description.textContent =
        data.weather[0].description;

        humidity.textContent =
        `Humidity: ${data.main.humidity}%`;

        wind.textContent =
        `Wind Speed: ${data.wind.speed} m/s`;

        feelsLike.textContent =
        `Feels Like: ${Math.round(data.main.feels_like)}°C`;

        const iconCode =
        data.weather[0].icon;

        weatherIcon.src =
        `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherCard.style.display = "block";

        errorMessage.textContent = "";

        document.getElementById("loading").style.display = "none";

    }

    catch(error){

        weatherCard.style.display = "none";

        errorMessage.textContent =
        "City not found. Please try again.";

        document.getElementById("loading").style.display = "none";

    }
}

cityInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        searchBtn.click();
    }

});