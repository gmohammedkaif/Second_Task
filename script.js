
const apiKey = "5d38330c756a4054b9094415262002"  //my api key


let searchButton = document.querySelector("#btn")

let temp = document.querySelector("#temperature")
let city_name = document.querySelector(".city-name")
let weatherImage = document.querySelector(".weather-icon")
let cloudDetail = document.querySelector("#cloud")
let humidity = document.querySelector("#humidity")
let wind = document.querySelector("#wind")
let minTemp = document.querySelector("#min")
let maxTemp = document.querySelector("#max")
let uv = document.querySelector("#uv")
let air = document.querySelector("#air")
let pressure = document.querySelector("#pressure")
let sunrise = document.querySelector("#sunrise")
let sunset = document.querySelector("#sunset")
let today = document.querySelector("#temp-day")
let loader = document.querySelector("#loader")
let weeklyCard = document.querySelector("#weekly-weather")

async function weatherSearch(city) {
    let inputval = document.querySelector("#inputField")
    if (inputval.value === "") {
        alert("please enter city or country name")
        return
    }
    loader.classList.remove("hidden")
    const apiUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=7&aqi=yes`
    try {
        const response = await fetch(apiUrl)
        const data = await response.json()

        if (data.error) {
            alert("please enter a valid city or country name")
            loader.classList.add("hidden")
            return
        }
        updateWeather(data)
        updateweeklyWeather(data)
        loader.classList.add("hidden")
    } catch (error) {
        alert("something went wrong please try again later")
        loader.classList.add("hidden")
    }


}


function updateWeather(data) {
    temp.innerHTML = data.current.temp_c + `°C`
    city_name.innerHTML = `${data.location.name}, ${data.location.country}`
    weatherImage.setAttribute("src", data.current.condition.icon)
    cloudDetail.innerHTML = data.current.condition.text
    humidity.textContent = `${data.current.humidity} %`
    wind.textContent = `${data.current.wind_kph} kph`
    minTemp.textContent = `Min Temperature : ${data.forecast.forecastday[0].day.mintemp_c}°C`
    maxTemp.textContent = `Max Temperature : ${data.forecast.forecastday[0].day.maxtemp_c}°C`
    uv.textContent = data.forecast.forecastday[0].day.uv
    air.textContent = data.current.air_quality.o3
    pressure.textContent = data.current.pressure_in
    sunrise.textContent = data.forecast.forecastday[0].astro.sunrise
    sunset.textContent = data.forecast.forecastday[0].astro.sunset
    let datebox = new Date()
    let alldays = { weekday: "long" }
    today.textContent = datebox.toLocaleDateString("en-IN", alldays)

    let inputval = document.querySelector("#inputField")
    inputval.value = ""

}


searchButton.addEventListener("click", function () {
    let inputValue = document.querySelector("#inputField").value.trim()
    weatherSearch(inputValue)
})

window.addEventListener("keydown", function (dets) {
    let inputValue = document.querySelector("#inputField").value.trim()
    if (dets.key === "Enter") {
        if (inputValue) {
            weatherSearch(inputValue)
        }
    }
})

function updateweeklyWeather(data) {
    weeklyCard.innerHTML = ""

    data.forecast.forecastday.forEach((day) => {
        const date = new Date(day.date)
        const dayName = date.toLocaleDateString("en-IN", { weekday: "short" })
        const temp = `${day.day.avgtemp_c}°C`
        const icon = day.day.condition.icon

        let cards = document.createElement("div")
        cards.classList.add("box1")
        cards.innerHTML = `<h4>${dayName}</h4>
        <img src="${icon}"/>
        <p>${temp}</p>`

        weeklyCard.appendChild(cards)
    });

}
