//HTML ELEMENTS WITH GET
const  citySelect = document.getElementById("city");
const  daysBox =  document.getElementById("days");
const  forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast() {
    try {
     const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
    console.log("Asking for:", url);

    

    results.textContent = "";
    statusText.textContent = "Loading Forecast...";

    const response = await fetch(url);

    if(!response.ok) {
        statusText.textContent = `Unable to get the forecast (${response.status}). Try days 1 to 16`;
        return;
    }


    const data = await response.json();
    console.log(data);

    

    for (let i = 0; i < data.daily.time.length; i++) {
        const row = document.createElement("li");
        row.className = "list-group-item";
        row.textContent = `Date: ${data.daily.time[i]} High Temp: ${data.daily.temperature_2m_max[i]}\u00B0F Precipitation: ${data.daily.precipitation_probability_max[i]}% chance of rain`;
        results.appendChild(row);
    }   

    statusText.textContent =`${daysBox.value}-day forecast`
    } catch (error) {
        console.log(error);
        statusText.textContent = "Something went wrong. Check the console."
    }


    
}

forecastBtn.addEventListener("click", getForecast);
