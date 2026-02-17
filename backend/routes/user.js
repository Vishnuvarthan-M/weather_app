import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import SearchHistory from '../models/SearchHistory.js';

const router = express.Router();

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'No token provided'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }
};

// Register new user
router.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: 'User already exists'
            });
        }

        // Create new user
        const user = new User({ email, password });
        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: {
                id: user._id,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({
            success: false,
            message: 'Registration failed'
        });
    }
});

// Login user
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                email: user.email
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({
            success: false,
            message: 'Login failed'
        });
    }
});

// Get user favorites
router.get('/favorites', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('favorites');

        res.json({
            success: true,
            data: user.favorites || []
        });
    } catch (error) {
        console.error('Favorites Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch favorites'
        });
    }
});

// Add favorite location
router.post('/favorites', authMiddleware, async (req, res) => {
    try {
        const { city, country } = req.body;

        const user = await User.findById(req.userId);

        // Check if already in favorites
        const exists = user.favorites.some(fav => fav.city === city);
        if (exists) {
            return res.status(400).json({
                success: false,
                message: 'Location already in favorites'
            });
        }

        user.favorites.push({ city, country });
        await user.save();

        res.json({
            success: true,
            message: 'Location added to favorites',
            data: user.favorites
        });
    } catch (error) {
        console.error('Add Favorite Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to add favorite'
        });
    }
});

// Remove favorite location
router.delete('/favorites/:id', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        user.favorites = user.favorites.filter(
            fav => fav._id.toString() !== req.params.id
        );
        await user.save();

        res.json({
            success: true,
            message: 'Location removed from favorites',
            data: user.favorites
        });
    } catch (error) {
        console.error('Remove Favorite Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to remove favorite'
        });
    }
});

// Get search history
router.get('/history', authMiddleware, async (req, res) => {
    try {
        const history = await SearchHistory
            .find({ user: req.userId })
            .sort({ searchedAt: -1 })
            .limit(10);

        res.json({
            success: true,
            data: history
        });
    } catch (error) {
        console.error('History Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch search history'
        });
    }
});

// Add to search history
router.post('/history', authMiddleware, async (req, res) => {
    try {
        const { city, country } = req.body;

        const history = new SearchHistory({
            user: req.userId,
            city,
            country
        });
        await history.save();

        res.json({
            success: true,
            message: 'Search recorded'
        });
    } catch (error) {
        console.error('Add History Error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to record search'
        });
    }
});

export default router;
