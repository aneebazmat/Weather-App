const apiKey = "dc1e63e1fcd2b2a890226e8705446881";
const apiURL = "https://api.openweathermap.org/data/2.5/weather?&units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {

    const response = await fetch(apiURL + city + `&appid=${apiKey}`);
    var data = await response.json();

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    } else {

        console.log(data);

        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".humidity").innerHTML = data.main.humidity + " %";
        document.querySelector(".wind-speed").innerHTML = data.wind.speed + " km/h";

        if (data.weather[0].main == "Clear") {
            weatherIcon.src = "Images/clear.png";
        }
        else if (data.weather[0].main == "Clouds") {
            weatherIcon.src = "Images/cloud.png";
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "Images/drizzle.png";
        }
        else if (data.weather[0].main == "Rain") {
            weatherIcon.src = "Images/rain.png";
        }
        else if (data.weather[0].main == "Mist") {
            weatherIcon.src = "Images/mist.png";
        }
        else if (data.weather[0].main == "Partly Cloud") {
            weatherIcon.src = "Images/weather.png";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }

}

searchBtn.addEventListener('click', () => {
    checkWeather(searchBox.value);
})

