import { useState } from 'react';
import { FaSearch, FaMapMarkerAlt } from 'react-icons/fa';
import './SearchBar.css';

const SearchBar = ({ onSearch, onLocationSearch }) => {
    const [city, setCity] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city);
            setCity('');
        }
    };

    const handleGeolocation = () => {
        if (!navigator.geolocation) {
            alert('Geolocation is not supported by your browser');
            return;
        }

        setLoading(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                onLocationSearch(position.coords.latitude, position.coords.longitude);
                setLoading(false);
            },
            (error) => {
                alert('Unable to retrieve your location');
                setLoading(false);
            }
        );
    };

    return (
        <div className="search-bar-container fade-in">
            <form onSubmit={handleSubmit} className="search-form">
                <div className="search-input-wrapper">
                    <FaSearch className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search for a city..."
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="search-input"
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    Search
                </button>
                <button
                    type="button"
                    onClick={handleGeolocation}
                    className="btn btn-secondary btn-icon"
                    disabled={loading}
                    title="Use my location"
                >
                    {loading ? (
                        <div className="spinner" style={{ width: '20px', height: '20px' }}></div>
                    ) : (
                        <FaMapMarkerAlt size={20} />
                    )}
                </button>
            </form>
        </div>
    );
};

export default SearchBar;
