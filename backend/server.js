import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { connectDB, sequelize } from './db.js';

// Sequelize Models
import { User, StudyData, StudyPlan, FlashcardDeck, Flashcard } from './models/index.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key-change-me';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to PostgreSQL & Sync Models
connectDB();

// Authentication Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.status(401).json({ error: 'Unauthorized' });

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Forbidden' });
        req.user = user; // { id, email }
        next();
    });
};

// --- AUTH API ---

app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const userExists = await User.findOne({ where: { email } });
        if (userExists) return res.status(400).json({ error: 'Email already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });

        res.status(201).json({
            token,
            user: { id: user.id, name: user.name, email: user.email }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(400).json({ error: 'Invalid credentials' });

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ error: 'Invalid credentials' });

        const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });

        res.json({
            token,
            user: { id: user.id, name: user.name, email: user.email }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- STUDY DATA API ---

app.get('/api/study/data', authenticateToken, async (req, res) => {
    try {
        const data = await StudyData.findOne({ where: { userId: req.user.id } });
        if (data) {
            res.json({
                subjects: data.subjects,
                exam_date: data.examDate,
                study_hours: data.studyHours,
                weak_subjects: data.weakSubjects,
                learning_style: data.learningStyle
            });
        } else {
            res.json({
                subjects: [],
                exam_date: '',
                study_hours: 4,
                weak_subjects: [],
                learning_style: 'Visual'
            });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/study/data', authenticateToken, async (req, res) => {
    try {
        const { subjects, exam_date, study_hours, weak_subjects, learning_style } = req.body;

        const defaults = {
            subjects: subjects || [],
            examDate: exam_date,
            studyHours: study_hours,
            weakSubjects: weak_subjects || [],
            learningStyle: learning_style
        };

        const [data, created] = await StudyData.findOrCreate({
            where: { userId: req.user.id },
            defaults
        });

        if (!created) {
            await data.update(defaults);
        }

        res.json({ message: 'Study data updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- STUDY PLAN API ---

app.get('/api/study/plan', authenticateToken, async (req, res) => {
    try {
        const plan = await StudyPlan.findOne({ where: { userId: req.user.id } });
        res.json(plan ? plan.planData : []);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/study/plan', authenticateToken, async (req, res) => {
    try {
        const { plan_data } = req.body;

        const [plan, created] = await StudyPlan.findOrCreate({
            where: { userId: req.user.id },
            defaults: { planData: plan_data || [] }
        });

        if (!created) {
            await plan.update({ planData: plan_data || [] });
        }

        res.json({ message: 'Study plan updated successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// --- FLASHCARDS API ---

app.get('/api/flashcards', authenticateToken, async (req, res) => {
    try {
        const decks = await FlashcardDeck.findAll({
            where: { userId: req.user.id },
            include: [{ model: Flashcard, as: 'cards' }]
        });
        
        res.json(decks.map(deck => ({
            id: deck.id,
            title: deck.title,
            cards: deck.cards.map(card => ({
                id: card.id,
                front: card.front,
                back: card.back
            }))
        })));
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/flashcards/deck', authenticateToken, async (req, res) => {
    try {
        const { title } = req.body;

        const deck = await FlashcardDeck.create({
            userId: req.user.id,
            title
        });

        res.status(201).json({
            id: deck.id,
            user_id: deck.userId,
            title: deck.title,
            cards: []
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.delete('/api/flashcards/deck/:deckId', authenticateToken, async (req, res) => {
    try {
        const deckId = req.params.deckId;

        const count = await FlashcardDeck.destroy({
            where: { id: deckId, userId: req.user.id }
        });

        if (count === 0) return res.status(404).json({ error: 'Deck not found' });

        res.json({ message: 'Deck deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/api/flashcards/deck/:deckId/cards', authenticateToken, async (req, res) => {
    try {
        const deckId = req.params.deckId;
        const { front, back } = req.body;

        const deck = await FlashcardDeck.findOne({ where: { id: deckId, userId: req.user.id } });
        if (!deck) return res.status(404).json({ error: 'Deck not found' });

        const newCard = await Flashcard.create({
            deckId: deck.id,
            front,
            back
        });

        res.status(201).json({
            id: newCard.id,
            deck_id: deckId,
            front: newCard.front,
            back: newCard.back
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
