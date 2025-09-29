document.addEventListener("DOMContentLoaded", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            getWeatherByCoords(latitude, longitude);
        }, () => {
            alert("Geolocation denied. Please search manually.");
        });
    } else {
        alert("Geolocation not supported.");
    }
});

function getWeatherByCoords(lat, lon) {
    const apiKey = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => displayWeather(data))
        .catch(err => console.error(err));
}
document.getElementById("search-btn").addEventListener("click", () => {
    const city = document.getElementById("city-input").value;
    if (city) getWeatherByCity(city);
});

function getWeatherByCity(city) {
    const apiKey = "YOUR_API_KEY"; // Replace with your API key
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(res => res.json())
        .then(data => displayWeather(data))
        .catch(err => console.error(err));
}
function displayWeather(data) {
    if (data.cod !== 200) {
        alert("City not found!");
        return;
    }
    document.getElementById("city-name").textContent = data.name;
    document.getElementById("temperature").textContent = `Temperature: ${data.main.temp}°C`;
    document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
    document.getElementById("condition").textContent = `Condition: ${data.weather[0].description}`;
}
// Add event listener for Enter key on input field
