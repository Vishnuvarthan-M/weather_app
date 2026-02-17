import { getWeatherIcon } from '../utils/weatherIcons';
import { WiHumidity, WiStrongWind } from 'react-icons/wi';
import './Forecast.css';

const Forecast = ({ data }) => {
    if (!data || !data.list) return null;

    // Get one forecast per day (every 8th item represents next day at same time)
    const dailyForecasts = data.list.filter((item, index) => index % 8 === 0).slice(0, 5);

    const getDayName = (timestamp) => {
        const date = new Date(timestamp * 1000);
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    return (
        <div className="forecast-container fade-in">
            <h3 className="mb-3">5-Day Forecast</h3>
            <div className="forecast-grid">
                {dailyForecasts.map((forecast, index) => {
                    const WeatherIcon = getWeatherIcon(forecast.weather[0].icon);

                    return (
                        <div key={index} className="forecast-card glass-card">
                            <div className="forecast-date">
                                {index === 0 ? 'Today' : getDayName(forecast.dt)}
                            </div>

                            <WeatherIcon className="forecast-icon" />

                            <div className="forecast-temp">
                                <span className="temp-max">{Math.round(forecast.main.temp_max)}°</span>
                                <span className="temp-divider">/</span>
                                <span className="temp-min">{Math.round(forecast.main.temp_min)}°</span>
                            </div>

                            <div className="forecast-description">
                                {forecast.weather[0].description}
                            </div>

                            <div className="forecast-details">
                                <div className="forecast-detail-item">
                                    <WiHumidity size={20} />
                                    <span>{forecast.main.humidity}%</span>
                                </div>
                                <div className="forecast-detail-item">
                                    <WiStrongWind size={20} />
                                    <span>{forecast.wind.speed} m/s</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Forecast;
