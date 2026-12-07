const { bratGen } = require('brat-canvas');

// Endpoint Brat V2
app.get('/api/bratv2', async (req, res) => {
    const text = req.query.text;
    if (!text) return res.status(400).json({ success: false, error: 'Parameter text wajib diisi' });
    try {
        const buffer = await bratGen(text, { theme: 'brat' });
        res.set('Content-Type', 'image/png');
        res.send(buffer);
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});
