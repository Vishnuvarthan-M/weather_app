import { WiHumidity, WiStrongWind, WiSunrise, WiSunset, WiThermometer } from 'react-icons/wi';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { getWeatherIcon } from '../utils/weatherIcons';
import './CurrentWeather.css';

const CurrentWeather = ({ data, onAddFavorite, isFavorite }) => {
    if (!data) return null;

    const WeatherIcon = getWeatherIcon(data.weather[0].icon);
    const temp = Math.round(data.main.temp);
    const feelsLike = Math.round(data.main.feels_like);

    const formatTime = (timestamp) => {
        return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="current-weather glass-card fade-in">
            <div className="weather-header">
                <div>
                    <h2 className="city-name">
                        {data.name}, {data.sys.country}
                    </h2>
                    <p className="weather-description">
                        {data.weather[0].description.charAt(0).toUpperCase() +
                            data.weather[0].description.slice(1)}
                    </p>
                </div>
                {onAddFavorite && (
                    <button
                        onClick={() => onAddFavorite(data.name, data.sys.country)}
                        className="btn btn-icon favorite-btn"
                        title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                        {isFavorite ? (
                            <FaHeart size={24} color="#f5576c" />
                        ) : (
                            <FaRegHeart size={24} />
                        )}
                    </button>
                )}
            </div>

            <div className="weather-main">
                <div className="temperature-section">
                    <WeatherIcon className="weather-icon" />
                    <div className="temperature-info">
                        <span className="temperature">{temp}°C</span>
                        <span className="feels-like">Feels like {feelsLike}°C</span>
                    </div>
                </div>

                <div className="weather-details">
                    <div className="detail-item">
                        <WiThermometer size={32} />
                        <div>
                            <span className="detail-label">Temp Range</span>
                            <span className="detail-value">
                                {Math.round(data.main.temp_min)}° / {Math.round(data.main.temp_max)}°
                            </span>
                        </div>
                    </div>

                    <div className="detail-item">
                        <WiHumidity size={32} />
                        <div>
                            <span className="detail-label">Humidity</span>
                            <span className="detail-value">{data.main.humidity}%</span>
                        </div>
                    </div>

                    <div className="detail-item">
                        <WiStrongWind size={32} />
                        <div>
                            <span className="detail-label">Wind Speed</span>
                            <span className="detail-value">{data.wind.speed} m/s</span>
                        </div>
                    </div>

                    <div className="detail-item">
                        <WiSunrise size={32} />
                        <div>
                            <span className="detail-label">Sunrise</span>
                            <span className="detail-value">{formatTime(data.sys.sunrise)}</span>
                        </div>
                    </div>

                    <div className="detail-item">
                        <WiSunset size={32} />
                        <div>
                            <span className="detail-label">Sunset</span>
                            <span className="detail-value">{formatTime(data.sys.sunset)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
