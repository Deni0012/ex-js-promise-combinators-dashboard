async function getDashboardData(loc) {
    const urls = ['destinations', 'weathers', 'airports'];
    const datas = urls.map((url => fetch(`http://localhost:3000/${url}?search=${loc}`)
        .then(res => { return res.json() })
    ));
    const [destinationData, weatherData, airportInfo] = await Promise.all(datas);
    const city = destinationData[0].name;
    const country = destinationData[0].country;
    const temperature = weatherData[0].temperature;
    const weather = weatherData[0].weather_description;
    const airport = await airportInfo[0].name;

    return { city, country, temperature, weather, airport }
}

(async () => {
    getDashboardData('london')
        .then(data => {
            console.log(`${data.city} is in ${data.country}.\n` +
                `Today there are ${data.temperature} degrees and the weather is ${data.weather}.\n` +
                `The main airport is ${data.airport}.\n`)
        })
})();