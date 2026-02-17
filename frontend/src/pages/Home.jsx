import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import Forecast from '../components/Forecast';
import Favorites from '../components/Favorites';
import { weatherAPI, userAPI } from '../services/api';
import { FaSignOutAlt } from 'react-icons/fa';
import './Home.css';

const Home = ({ user, onLogout }) => {
    const [currentWeather, setCurrentWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (user) {
            loadFavorites();
        }
    }, [user]);

    const loadFavorites = async () => {
        try {
            const response = await userAPI.getFavorites();
            setFavorites(response.data.data);
        } catch (err) {
            console.error('Failed to load favorites:', err);
        }
    };

    const handleSearch = async (city) => {
        setLoading(true);
        setError(null);

        try {
            const [weatherRes, forecastRes] = await Promise.all([
                weatherAPI.getCurrentWeather(city),
                weatherAPI.getForecast(city)
            ]);

            setCurrentWeather(weatherRes.data.data);
            setForecast(forecastRes.data.data);

            // Add to search history if logged in
            if (user) {
                try {
                    await userAPI.addHistory(
                        weatherRes.data.data.name,
                        weatherRes.data.data.sys.country
                    );
                } catch (err) {
                    console.error('Failed to add to history:', err);
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch weather data');
            setCurrentWeather(null);
            setForecast(null);
        } finally {
            setLoading(false);
        }
    };

    const handleLocationSearch = async (lat, lon) => {
        setLoading(true);
        setError(null);

        try {
            const [weatherRes, forecastRes] = await Promise.all([
                weatherAPI.getWeatherByCoords(lat, lon),
                weatherAPI.getForecastByCoords(lat, lon)
            ]);

            setCurrentWeather(weatherRes.data.data);
            setForecast(forecastRes.data.data);

            // Add to search history if logged in
            if (user) {
                try {
                    await userAPI.addHistory(
                        weatherRes.data.data.name,
                        weatherRes.data.data.sys.country
                    );
                } catch (err) {
                    console.error('Failed to add to history:', err);
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch weather data');
            setCurrentWeather(null);
            setForecast(null);
        } finally {
            setLoading(false);
        }
    };

    const handleAddFavorite = async (city, country) => {
        if (!user) {
            alert('Please login to add favorites');
            return;
        }

        const isFavorite = favorites.some(fav => fav.city === city);

        if (isFavorite) {
            const favorite = favorites.find(fav => fav.city === city);
            await handleRemoveFavorite(favorite._id);
        } else {
            try {
                const response = await userAPI.addFavorite(city, country);
                setFavorites(response.data.data);
            } catch (err) {
                alert('Failed to add to favorites');
            }
        }
    };

    const handleRemoveFavorite = async (id) => {
        try {
            const response = await userAPI.removeFavorite(id);
            setFavorites(response.data.data);
        } catch (err) {
            alert('Failed to remove from favorites');
        }
    };

    const isFavorite = currentWeather && favorites.some(
        fav => fav.city === currentWeather.name
    );

    return (
        <div className="home-page">
            <header className="header">
                <div className="container">
                    <div className="header-content">
                        <h1>Weather App</h1>
                        {user && (
                            <div className="user-info">
                                <span className="user-email">{user.email}</span>
                                <button onClick={onLogout} className="btn btn-secondary" title="Logout">
                                    <FaSignOutAlt />
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <main className="container">
                <SearchBar onSearch={handleSearch} onLocationSearch={handleLocationSearch} />

                {error && (
                    <div className="error-message glass-card fade-in">
                        {error}
                    </div>
                )}

                {loading && (
                    <div className="loading-container fade-in">
                        <div className="spinner"></div>
                        <p>Loading weather data...</p>
                    </div>
                )}

                <div className="weather-layout">
                    <div className="weather-main-content">
                        {currentWeather && (
                            <CurrentWeather
                                data={currentWeather}
                                onAddFavorite={handleAddFavorite}
                                isFavorite={isFavorite}
                            />
                        )}

                        {forecast && <Forecast data={forecast} />}

                        {!currentWeather && !loading && !error && (
                            <div className="welcome-message glass-card fade-in">
                                <h2>Welcome to Weather App! 🌤️</h2>
                                <p className="text-secondary">
                                    Search for a city to see current weather and 5-day forecast
                                </p>
                            </div>
                        )}
                    </div>

                    {favorites.length > 0 && (
                        <aside className="sidebar">
                            <Favorites
                                favorites={favorites}
                                onSelect={handleSearch}
                                onRemove={handleRemoveFavorite}
                                isLoggedIn={!!user}
                            />
                        </aside>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Home;
