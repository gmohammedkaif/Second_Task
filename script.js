const apiKey = "5d87cbca845446f58d191718262002"

async function weatherApp() {
    const response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=da23c3d335434670813165814252311&q=${city}&days=7&aqi=y…`)

    const data = await response.json()

    console.log(city.name)

}