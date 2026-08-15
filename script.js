const API_KEY = "b83daf9d1cab5ac020ed72fad33bae85";

async function getWeather() {

    const city = document.getElementById("city").value;

    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`; 
    
    const res = await fetch(url);
    const data = await res.json();

    document.getElementById("name").innerText =
        data.name;

    document.getElementById("temp").innerText =
        `${Math.round(data.main.temp)}°C`;

    document.getElementById("condition").innerText =
        data.weather[0].description;

    document.getElementById("humidity").innerText =
        data.main.humidity + "%";

    document.getElementById("wind").innerText =
        (data.wind.speed * 3.6).toFixed(1) + " km/h";

    document.getElementById("feels").innerText =
        Math.round(data.main.feels_like) + "°C";
}