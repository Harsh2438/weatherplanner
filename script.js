const apiKey = "43a0c7572737aa2c26f7f7ad5360a62b";

document.getElementById("searchBtn").addEventListener("click", getWeather);

async function getWeather() {

    const city = document.getElementById("city").value;

    if(city==""){
        alert("Please enter a city");
        return;
    }

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try{

        
        const weatherResponse = await fetch(weatherUrl);
        const weatherData = await weatherResponse.json();

        if(weatherData.cod != 200){
            alert("City not found");
            return;
        }

       
        const forecastResponse = await fetch(forecastUrl);
        const forecastData = await forecastResponse.json();

        showWeather(weatherData);
        showPacking(weatherData);
        showForecast(forecastData);
        changeBackground(weatherData.weather[0].main);

    }
    catch(error){
        console.log(error);
        alert("Something went wrong");
    }

}

function showWeather(data){

    document.getElementById("weather").innerHTML=`

    <div class="weather-card">

        <h2>${data.name}</h2>

        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

        <h3>${data.main.temp} °C</h3>

        <p>${data.weather[0].main}</p>

        <p>Humidity : ${data.main.humidity}%</p>

        <p>Wind : ${data.wind.speed} m/s</p>

    </div>

    `;

}

function showPacking(data){

    let temp=data.main.temp;
    let humidity=data.main.humidity;
    let condition=data.weather[0].main;

    let items=[];

    if(condition=="Rain" || condition=="Drizzle" || condition=="Thunderstorm"){
        items.push("☔ Umbrella");
    }

    if(condition=="Snow"){
        items.push("🥾 Waterproof Boots");
    }

    if(temp<10){
        items.push("🧥 Jacket");
        items.push("🧤 Gloves");
    }

    if(temp>30){
        items.push("🩳 Light Clothes");
        items.push("🧴 Sunscreen");
    }

    if(humidity>70){
        items.push("👕 Breathable Clothes");
    }

    if(items.length==0){
        items.push("😊 Normal Clothes");
    }

    let output="<div class='packing-card'><h2>Packing Suggestions</h2><ul>";

    items.forEach(function(item){
        output+="<li>"+item+"</li>";
    });

    output+="</ul></div>";

    document.getElementById("packing").innerHTML=output;

}

function showForecast(data){

    let html="";

    // Show next 3 days (every 8th item = 24 hours)
    for(let i=8;i<=24;i+=8){

        let day=data.list[i];

        html+=`

        <div class="forecast-card">

            <h3>${day.dt_txt.split(" ")[0]}</h3>

            <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

            <p>${day.weather[0].main}</p>

            <p>${day.main.temp} °C</p>

        </div>

        `;

    }

    document.getElementById("forecast").innerHTML=html;

}

function changeBackground(condition){

    if(condition=="Clear"){
        document.body.style.background="orange";
    }
    else if(condition=="Rain"){
        document.body.style.background="lightblue";
    }
    else if(condition=="Clouds"){
        document.body.style.background="gray";
    }
    else if(condition=="Snow"){
        document.body.style.background="white";
    }
    else{
        document.body.style.background="#87CEEB";
    }

}