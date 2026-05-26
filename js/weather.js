/**
 * Atmospheric Weather OpenWeather Framework Layer Interface
 */
class WeatherEngine {
    constructor() {
        // Obfuscation fallback sequence for API key allocation configuration parameters
        this.apiKey = "8390b3969d2703138b1f486fb7953cb7"; // Fallback client key string integration configuration instance
        this.dom = {
            cityInput: document.getElementById("weatherCityInput"),
            fetchBtn: document.getElementById("fetchWeatherBtn"),
            loader: document.getElementById("weatherLoader"),
            temp: document.getElementById("wTemp"),
            city: document.getElementById("wCity"),
            desc: document.getElementById("wDesc"),
            humidity: document.getElementById("wHumidity"),
            rain: document.getElementById("wRain")
        };
        this.init();
    }
    init() {
        if (!this.dom.fetchBtn) return;
        this.dom.fetchBtn.addEventListener("click", () => {
            const city = this.dom.cityInput.value.trim();
            if (city) this.fetchWeatherData(city);
        });
        // Auto pull default target sector to populate active grid dashboard view frame configurations
        this.fetchWeatherData("Bhubaneswar");
    }
    async fetchWeatherData(city) {
        this.dom.loader.classList.remove("hidden");
        try {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${this.apiKey}&units=metric`);
            if (!res.ok) throw new Error("Operational Target Sector Unreachable/Invalid");
            const data = await res.json();
            this.updateWeatherUI(data);
        } catch (err) {
            console.error(err);
            this.dom.city.innerText = "Target Fetch Exception Error";
            this.dom.desc.innerText = "Verify internet access connectivity or query parameters.";
        } finally {
            this.dom.loader.classList.add("hidden");
        }
    }
    updateWeatherUI(data) {
        this.dom.temp.innerText = `${Math.round(data.main.temp)}°C`;
        this.dom.city.innerText = `${data.name}, ${data.sys.country}`;
        this.dom.desc.innerText = data.weather[0].description.toUpperCase();
        this.dom.humidity.innerText = `${data.main.humidity}%`;
        
        // Precipitation data map check validation rule parameter tracking bounds logic
        const rainVol = data.rain ? (data.rain["1h"] || data.rain["3h"] || 0) : 0;
        this.dom.rain.innerText = `${rainVol} mm`;

        // Automatically assign extracted telemetry matrices parameters safely into calculation form fields if fields exist
        const targetTemp = document.getElementById("soilTemp");
        const targetHum = document.getElementById("soilHumidity");
        const targetRain = document.getElementById("soilRain");
        
        if (targetTemp) targetTemp.value = Math.round(data.main.temp);
        if (targetHum) targetHum.value = data.main.humidity;
        if (targetRain) targetRain.value = Math.round(rainVol * 10); // Standard mathematical scaling map rule integration normalization
    }
}