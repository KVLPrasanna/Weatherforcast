document.getElementById("search-btn").addEventListener("click", () => {
    let city = document.getElementById("city-input").value.trim();
    
    let result = document.getElementById("weather-result");
    let apiKey = "1ebb813fd201d8739466fb724d52af94"; 
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    if (!city) {
        result.innerHTML = "<p>Please enter a city name</p>";
        return;
    }

   fetch(url)
        .then(response =>response.json())
        .then(data => {
            if (data.cod === 200) {
                document.getElementById("cityname").textContent = data.name;
                document.getElementById("temperature").textContent = `Temperature: ${data.main.temp} °C`;
                document.getElementById("condition").textContent = `Condition: ${data.weather[0].description}`;
                document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;
                document.getElementById("wind-speed").textContent = `Wind Speed: ${data.wind.speed} m/s`;

            } else {
                 document.getElementById("cityname").textContent = "City not found";
                document.getElementById("temperature").textContent = "";
                document.getElementById("condition").textContent = "";
                document.getElementById("humidity").textContent = "";
                document.getElementById("wind-speed").textContent ="";

            }
        })
        .catch(error => {
            console.error("Error fetching weather:", error);
             document.getElementById("cityname").textContent ="Something went wrong";
            document.getElementById("temperature").textContent = "";
            document.getElementById("condition").textContent = "";
        });
});
