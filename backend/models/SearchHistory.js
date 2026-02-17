import mongoose from 'mongoose';

const searchHistorySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    city: {
        type: String,
        required: true
    },
    country: String,
    searchedAt: {
        type: Date,
        default: Date.now
    }
});

// Index for faster queries
searchHistorySchema.index({ user: 1, searchedAt: -1 });

const SearchHistory = mongoose.model('SearchHistory', searchHistorySchema);

export default SearchHistory;
