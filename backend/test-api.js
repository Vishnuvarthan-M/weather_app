const axios = require('axios');
require('dotenv').config();

const API_KEY = process.env.OPENWEATHER_API_KEY;

console.log('Testing OpenWeatherMap API Key...');
console.log('API Key (first 8 chars):', API_KEY ? API_KEY.substring(0, 8) + '...' : 'NOT FOUND');

axios.get(`https://api.openweathermap.org/data/2.5/weather?q=London&appid=${API_KEY}`)
    .then(response => {
        console.log('\n✅ SUCCESS! API key is working!');
        console.log('Weather in London:', response.data.weather[0].description);
        console.log('Temperature:', (response.data.main.temp - 273.15).toFixed(1) + '°C');
    })
    .catch(error => {
        console.log('\n❌ ERROR:', error.response?.data?.message || error.message);
        if (error.response?.status === 401) {
            console.log('\n⚠️  This means your API key is not activated yet.');
            console.log('New API keys take 5-10 minutes to activate.');
            console.log('Please wait a few minutes and try again.');
        }
    });
