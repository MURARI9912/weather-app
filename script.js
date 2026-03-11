const apiKey = "796d2af05ca6f6553b6c9b28f4fd7a81";

async function getWeather(){

let city = document.getElementById("city").value;

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);
let data = await response.json();

displayWeather(data);

}

function displayWeather(data){

document.getElementById("weather").innerHTML = `

<h2>${data.name}</h2>

<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

<p>Temperature: ${data.main.temp} °C</p>

<p>Weather: ${data.weather[0].description}</p>

<p>Humidity: ${data.main.humidity}%</p>

`;

}

function getLocationWeather(){

navigator.geolocation.getCurrentPosition(async function(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

let response = await fetch(url);
let data = await response.json();

displayWeather(data);

});

}