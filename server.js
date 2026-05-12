const express = require('express');
const axios = require('axios');
const cors = require('cors');
const app = express();
app.use(cors());

const WIKI_HEADERS = {
    'User-Agent': 'ChronoScope/1.0 (history-hub app; your@email.com)'
};

// Existing route — returns events for a given day
app.get('/events', async (req, res) => {
    // Zero-pad month and day so Wikipedia API receives e.g. "04/06" not "4/6"
    const month = String(req.query.month).padStart(2, '0');
    const day   = String(req.query.day).padStart(2, '0');

    if (!month || !day) {
        return res.status(400).json({ error: 'month and day are required' });
    }

    try {
        const response = await axios.get(
            `https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${month}/${day}`,
            { headers: WIKI_HEADERS }
        );
        const events = response.data.events.map(event => ({
            year: event.year,
            text: event.text,
            pageSlug: event.pages && event.pages.length > 0
                ? event.pages[0].key || event.pages[0].title.replace(/ /g, '_')
                : null,
            thumbnail: event.pages && event.pages.length > 0 && event.pages[0].thumbnail
                ? event.pages[0].thumbnail.source
                : null
        }));
        res.json(events);
    } catch (error) {
        const status = error.response?.status || 500;
        const detail = error.response?.data || error.message;
        console.error(`[/events] Wikipedia API error ${status}:`, detail);
        res.status(500).json({ error: 'Error fetching data from Wikipedia', status, detail });
    }
});

// New route — returns full Wikipedia summary for a page slug
app.get('/detail', async (req, res) => {
    const { slug } = req.query;
    if (!slug) return res.status(400).json({ error: 'slug is required' });

    try {
        const response = await axios.get(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(slug)}`,
            { headers: WIKI_HEADERS }
        );
        const d = response.data;
        res.json({
            title:       d.title,
            extract:     d.extract,
            thumbnail:   d.thumbnail ? d.thumbnail.source : null,
            pageUrl:     d.content_urls ? d.content_urls.desktop.page : null,
            description: d.description || null
        });
    } catch (error) {
        const status = error.response?.status || 500;
        const detail = error.response?.data || error.message;
        console.error(`[/detail] Wikipedia API error ${status}:`, detail);
        res.status(500).json({ error: 'Error fetching detail from Wikipedia', status, detail });
    }
});

app.listen(5000, () => console.log('Server running on port 5000'));
