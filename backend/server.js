require('dotenv').config();

const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const { MongoClient } = require('mongodb');

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ugc_ai';

let mongoClient;
let db;

function hashPassword(password, salt) {
    return crypto.pbkdf2Sync(password, salt, 100000, 64, 'sha512').toString('hex');
}

function createToken() {
    return `ugc_${crypto.randomBytes(24).toString('hex')}`;
}

async function getUsersCollection() {
    if (!db) {
        throw new Error('MongoDB is not connected');
    }
    return db.collection('users');
}

async function connectMongo() {
    try {
        mongoClient = new MongoClient(mongoUri);
        await mongoClient.connect();
        db = mongoClient.db();

        const usersCollection = await getUsersCollection();
        await usersCollection.createIndex({ email: 1 }, { unique: true });
        console.log('MongoDB connected');
    } catch (error) {
        console.error('MongoDB connection failed:', error.message);
    }
}

connectMongo();

app.use(
    cors({
        origin: [CLIENT_URL, 'http://127.0.0.1:5173'],
        credentials: true,
    })
);
app.use(express.json());

app.get('/api/health', async (_, res) => {
    const mongoStatus = mongoClient?.topology?.isConnected?.() ? 'connected' : 'disconnected';
    res.json({ ok: true, service: 'UGC AI auth backend', mongo: mongoStatus });
});

app.post('/api/auth/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email, and password are required' });
        }

        const normalizedEmail = String(email).trim().toLowerCase();
        const usersCollection = await getUsersCollection();

        const existingUser = await usersCollection.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(409).json({ message: 'This email is already registered' });
        }

        const salt = crypto.randomBytes(16).toString('hex');
        const passwordHash = hashPassword(password, salt);

        const newUser = {
            name: String(name).trim(),
            email: normalizedEmail,
            passwordHash,
            salt,
            avatar: null,
            provider: 'email',
            createdAt: new Date(),
        };

        const result = await usersCollection.insertOne(newUser);

        const user = {
            id: result.insertedId.toString(),
            name: newUser.name,
            email: newUser.email,
            avatar: newUser.avatar,
            provider: newUser.provider,
        };

        return res.status(201).json({
            success: true,
            token: createToken(),
            user,
        });
    } catch (error) {
        console.error('Signup error:', error.message);
        return res.status(503).json({
            message: 'MongoDB is not available. Please add a valid MONGODB_URI in your .env file.',
        });
    }
});

app.post('/api/auth/signin', async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const normalizedEmail = String(email).trim().toLowerCase();
        const usersCollection = await getUsersCollection();
        const user = await usersCollection.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const computedHash = hashPassword(password, user.salt);
        if (computedHash !== user.passwordHash) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const safeUser = {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            avatar: user.avatar,
            provider: user.provider,
        };

        return res.json({
            success: true,
            token: createToken(),
            user: safeUser,
        });
    } catch (error) {
        console.error('Signin error:', error.message);
        return res.status(503).json({
            message: 'MongoDB is not available. Please add a valid MONGODB_URI in your .env file.',
        });
    }
});

app.post('/api/auth/logout', (_, res) => {
    res.json({ success: true, message: 'Signed out successfully' });
});

app.listen(PORT, () => {
    console.log(`UGC AI auth backend running at http://localhost:${PORT}`);
});
