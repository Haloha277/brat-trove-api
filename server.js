const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

// ==========================================
// ENDPOINT BRAT V2 (Gambar)
// ==========================================
app.get('/api/bratv2', (req, res) => {
    const text = req.query.text;
    if (!text) {
        return res.status(400).json({ 
            success: false, 
            error: 'Parameter text wajib diisi' 
        });
    }

    try {
        // Redirect langsung ke API gambar publik (ringan, tanpa library)
        const imageUrl = `https://api.nexadev.my.id/api/canvas/brat?text=${encodeURIComponent(text)}`;
        res.redirect(imageUrl);
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: 'Gagal generate Brat' 
        });
    }
});

// ==========================================
// UNTUK VERCEL & LOCALHOST
// ==========================================
if (process.env.NODE_ENV !== 'production') {
    const PORT = 3000;
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`API berjalan di http://localhost:${PORT}`);
    });
}

module.exports = app;
