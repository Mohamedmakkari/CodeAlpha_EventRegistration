const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// 1. Connexion lel base de données MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/url_shortener', {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => console.log("Mreguel! MongoDB connecté lel URL Shortener."));

// 2. Création mte3 Model URL
const urlSchema = new mongoose.Schema({
    originalUrl: String,
    shortCode: String
});
const Url = mongoose.model('Url', urlSchema);

// Fonction bech ta3mel code sghir (Short Code)
const generateShortCode = () => Math.random().toString(36).substring(2, 8);

// 3. API Endpoints
// -> Tsob URL twila bech yrajja3lek URL 9sira
app.post('/shorten', async (req, res) => {
    try {
        const { originalUrl } = req.body;
        if (!originalUrl) return res.status(400).json({ error: "A3tini el lien el s7i7 aman" });

        const shortCode = generateShortCode();
        const newUrl = new Url({ originalUrl, shortCode });
        await newUrl.save();

        const shortUrl = `http://localhost:3000/${shortCode}`;
        res.status(201).json({ 
            message: "Sayé, el lien sghar!", 
            originalUrl, 
            shortCode, 
            shortUrl 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// -> Route bech thezek lel lien el s7i7 ki tendah lel code la9sir (Redirect)
app.get('/:shortCode', async (req, res) => {
    try {
        const urlData = await Url.findOne({ shortCode: req.params.shortCode });
        if (urlData) {
            res.redirect(urlData.originalUrl); // Thezzek lel site l'asli
        } else {
            res.status(404).json({ error: "Lien mouch mawjoud" });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Lancement mte3 server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur URL Shortener yekhdem 3ala port ${PORT}...`);
});