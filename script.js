const apiKey = "57aa5f66cc9d3de4cea480c13826aa13";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

async function checkWeather(city) {
    const errorMsg = document.getElementById("errorMsg");
    const weatherDisplay = document.getElementById("weatherDisplay");
    
    // Clear previous errors
    errorMsg.innerText = "";

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        // If the response is not "OK" (e.g., 404 City Not Found), throw an error
        if (!response.ok) {
            throw new Error("City not found. Please try again.");
        }

        const data = await response.json();

        // Update UI with Data
        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("description").innerText = data.weather[0].description;
        document.getElementById("humidity").innerText = data.main.humidity;

        // Show the weather display
        weatherDisplay.style.display = "block";

    } catch (error) {
        // Handle wrong city input or network issues
        weatherDisplay.style.display = "none";
        errorMsg.innerText = error.message;
        console.error("Fetch Error:", error);
    }
}

searchBtn.addEventListener("click", () => {
    if (cityInput.value.trim() !== "") {
        checkWeather(cityInput.value);
    }
});

// Allow "Enter" key to trigger search
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(cityInput.value);
    }
});