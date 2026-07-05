const input = document.getElementById("cityInput");
const btn = document.getElementById("searchBtn");
const result = document.getElementById("result");

const WEATHER = {
  0:["Clear sky","☀️"],
  1:["Mainly clear","🌤️"],
  2:["Partly cloudy","⛅"],
  3:["Overcast","☁️"],
  45:["Fog","🌫️"],
  48:["Rime fog","🌫️"],
  51:["Light drizzle","🌦️"],
  53:["Drizzle","🌦️"],
  55:["Heavy drizzle","🌦️"],
  61:["Light rain","🌧️"],
  63:["Rain","🌧️"],
  65:["Heavy rain","🌧️"],
  71:["Light snow","🌨️"],
  73:["Snow","🌨️"],
  75:["Heavy snow","🌨️"],
  80:["Rain showers","🌦️"],
  81:["Rain showers","🌦️"],
  82:["Violent showers","⛈️"],
  95:["Thunderstorm","⛈️"],
  96:["Thunderstorm + hail","⛈️"],
  99:["Thunderstorm + hail","⛈️"]
};

async function getWeather(){

    const city = input.value.trim();

    if(city===""){

        alert("Please enter a city or country.");

        return;
    }

    result.innerHTML="<p>Loading...</p>";

    btn.disabled=true;

    try{

        const geoRes = await fetch(
        "https://geocoding-api.open-meteo.com/v1/search?name="
        + encodeURIComponent(city)
        + "&count=1"
        );

        if(!geoRes.ok){

            throw new Error("Failed");
        }

        const geoData = await geoRes.json();

        if(!geoData.results){

            result.innerHTML="<p>Location not found.</p>";

            return;
        }

        const place = geoData.results[0];

        const weatherRes = await fetch(

        "https://api.open-meteo.com/v1/forecast?latitude="
        + place.latitude
        + "&longitude="
        + place.longitude
        + "&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&timezone=auto"

        );

        if(!weatherRes.ok){

            throw new Error("Weather Error");
        }

        const weatherData = await weatherRes.json();

        const current = weatherData.current;

        const info = WEATHER[current.weather_code] || ["Unknown","❓"];

        result.innerHTML=`

        <div class="big">
        ${info[1]} ${Math.round(current.temperature_2m)}°C
        </div>

        <div class="place">
        ${place.name}, ${place.country}
        </div>

        <div class="cond">
        ${info[0]}
        </div>

        <div class="extra">
        💧 Humidity: ${current.relative_humidity_2m}%<br><br>
        💨 Wind Speed: ${current.wind_speed_10m} km/h
        </div>

        `;

    }

    catch(error){

        console.log(error);

        result.innerHTML="<p>Something went wrong.</p>";
    }

    finally{

        btn.disabled=false;
    }

}

btn.addEventListener("click",getWeather);

input.addEventListener("keydown",function(e){

    if(e.key==="Enter"){

        getWeather();
    }

});


themeToggle.addEventListener("click", function() {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    themeToggle.textContent = "☀";
  } else {
    themeToggle.textContent = "☾";
  }
});

render();