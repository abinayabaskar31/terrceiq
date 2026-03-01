function analyzeTerrace(imageNo) {

    const resultImage = document.getElementById("resultImage");
    const overlay = document.getElementById("overlay");
    const sunText = document.getElementById("sunText");
    const plantText = document.getElementById("plantText");

    resultImage.src = `images/terrace${imageNo}.jpg`;

    if (imageNo === 1 || imageNo === 4) {
        overlay.style.backgroundColor = "red";
        sunText.innerText = "☀️ High Sunlight Area";
        plantText.innerText =
            "Recommended Plants: Tomato, Chilli, Brinjal, Sunflower";

    } else if (imageNo === 2 || imageNo === 5) {
        overlay.style.backgroundColor = "orange";
        sunText.innerText = "🌤 Medium Sunlight Area";
        plantText.innerText =
            "Recommended Plants: Spinach, Mint, Coriander";

    } else {
        overlay.style.backgroundColor = "yellow";
        sunText.innerText = "🌥 Low Sunlight Area";
        plantText.innerText =
            "Recommended Plants: Lettuce, Fenugreek, Indoor Herbs";
    }
}
function analyzeImage() 
{

    let fileInput = document.getElementById("imageUpload");
    let direction = document.getElementById("direction").value;
    let time = document.getElementById("time").value;

    if (fileInput.files.length === 0) {
        alert("Please upload an image");
        return;
    }

    // Temporary demo output
    // Later this image will come from OpenCV output
    document.getElementById("resultImage").src =
        "../output/result.png";

    alert("Analysis Started\nDirection: " + direction +
          "\nTime: " + time);
}
//weather 
async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();
    const apiKey = "e31d57f9d51257c8884e781c0e7fa209"; // Keep your API key here

    if (!city) {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            alert(data.message);
            return;
        }

        const temp = data.main.temp;
        const humidity = data.main.humidity;
        const weather = data.weather[0].main;

        let wateringAdvice = "";
        let adviceClass = "";

        if (weather.toLowerCase().includes("rain")) {
            wateringAdvice = "🌧 It’s raining! No need to water today.";
            adviceClass = "rain";
        }
        else if (temp > 35) {
            wateringAdvice = "🔥 Very hot! Water plants twice today.";
            adviceClass = "hot";
        }
        else if (temp > 25) {
            wateringAdvice = "☀ Warm weather. Water once in evening.";
            adviceClass = "warm";
        }
        else {
            wateringAdvice = "🌤 Cool weather. Light watering is enough.";
            adviceClass = "cool";
        }

        document.getElementById("weatherResult").innerHTML = `
            <div class="weather-card">
                <h4>City</h4>
                <p>${data.name}</p>
            </div>

            <div class="weather-card">
                <h4>Temperature</h4>
                <p>${temp} °C</p>
            </div>

            <div class="weather-card">
                <h4>Humidity</h4>
                <p>${humidity}%</p>
            </div>

            <div class="weather-card">
                <h4>Condition</h4>
                <p>${weather}</p>
            </div>

            <div class="weather-card advice-card ${adviceClass}">
                <h4>Smart Watering Advice</h4>
                <p>${wateringAdvice}</p>
            </div>
        `;

    } catch (error) {
        console.error(error);
        alert("Something went wrong.");
    }
}