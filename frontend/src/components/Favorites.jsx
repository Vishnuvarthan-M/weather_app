import { FaTrash, FaMapMarkerAlt } from 'react-icons/fa';
import './Favorites.css';

const Favorites = ({ favorites, onSelect, onRemove, isLoggedIn }) => {
    if (!isLoggedIn) {
        return (
            <div className="favorites-container glass-card">
                <h3 className="mb-2">Favorites</h3>
                <p className="text-muted text-center">Login to save favorite locations</p>
            </div>
        );
    }

    if (!favorites || favorites.length === 0) {
        return (
            <div className="favorites-container glass-card">
                <h3 className="mb-2">Favorites</h3>
                <p className="text-muted text-center">No favorites yet</p>
            </div>
        );
    }

    return (
        <div className="favorites-container glass-card fade-in">
            <h3 className="mb-3">Favorites</h3>
            <div className="favorites-list">
                {favorites.map((favorite) => (
                    <div key={favorite._id} className="favorite-item">
                        <button
                            onClick={() => onSelect(favorite.city)}
                            className="favorite-location"
                        >
                            <FaMapMarkerAlt size={16} />
                            <div>
                                <div className="favorite-city">{favorite.city}</div>
                                {favorite.country && (
                                    <div className="favorite-country">{favorite.country}</div>
                                )}
                            </div>
                        </button>
                        {onRemove && (
                            <button
                                onClick={() => onRemove(favorite._id)}
                                className="btn-remove"
                                title="Remove from favorites"
                            >
                                <FaTrash size={12} />
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Favorites;
