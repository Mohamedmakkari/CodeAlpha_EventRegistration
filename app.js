const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// 1. Connexion lel base de données MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/event_registration', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("Mreguel! MongoDB connecté."));

// 2. Création mte3 les Models (Events & Registrations)
const EventSchema = new mongoose.Schema({
    name: String,
    description: String,
    date: Date,
    location: String
});
const Event = mongoose.model('Event', EventSchema);

const RegistrationSchema = new mongoose.Schema({
    userId: String, // ID mte3 l'utilisateur
    userName: String,
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' }, // Merbouta bel Event model
    status: { type: String, default: 'registered' }
});
const Registration = mongoose.model('Registration', RegistrationSchema);

// 3. API Endpoints
// -> Tchouf la liste des événements (View event list)
app.get('/events', async (req, res) => {
    try {
        const events = await Event.find();
        res.json(events);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -> Tchouf les détails mte3 événement wehed (Event details)
app.get('/events/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: "Event mouch mawjoud" });
        res.json(event);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -> Tsob formulaire d'inscription (Submit registration form)
app.post('/register', async (req, res) => {
    try {
        const { userId, userName, eventId } = req.body;
        const newRegistration = new Registration({ userId, userName, eventId });
        await newRegistration.save();
        res.status(201).json({ message: "Sayé, rak m9ayed fil event!", registration: newRegistration });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// -> Tchouf les inscriptions mte3 user mo3ayen (View user registrations)
app.get('/registrations/:userId', async (req, res) => {
    try {
        const regs = await Registration.find({ userId: req.params.userId }).populate('eventId');
        res.json(regs);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -> Tfasakh walla t'annuli l'inscription (Cancel registration)
app.delete('/register/:id', async (req, res) => {
    try {
        await Registration.findByIdAndDelete(req.params.id);
        res.json({ message: "L'inscription tfaskhet binajeh." });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Lancement mte3 server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur yekhdem 3ala port ${PORT}...`);
});