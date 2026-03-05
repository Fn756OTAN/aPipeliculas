"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const axios_1 = __importDefault(require("axios"));
const cheerio = __importStar(require("cheerio"));
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
function extractImdbId(url) {
    const match = url.match(/tt\d+/);
    return match ? match[0] : null;
}
async function scrapeImdb(imdbId) {
    const url = `https://www.imdb.com/title/${imdbId}/`;
    const headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept-Language': 'es-ES,es;q=0.9,en;q=0.8',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    };
    const response = await axios_1.default.get(url, { headers, timeout: 15000 });
    const $ = cheerio.load(response.data);
    // Extract JSON-LD structured data
    let jsonData = {};
    $('script[type="application/ld+json"]').each((_, el) => {
        try {
            const parsed = JSON.parse($(el).html() || '{}');
            if (parsed['@type'] === 'Movie' || parsed['@type'] === 'TVSeries') {
                jsonData = parsed;
            }
        }
        catch { }
    });
    const title = jsonData.name || $('h1[data-testid="hero__pageTitle"] span').first().text() || 'Sin título';
    const year = jsonData.datePublished?.substring(0, 4) || '';
    const rating = jsonData.aggregateRating?.ratingValue?.toString() || 'N/A';
    const votes = jsonData.aggregateRating?.ratingCount?.toString() || '0';
    const description = jsonData.description || $('span[data-testid="plot-xl"]').text() || '';
    const poster = jsonData.image || '';
    const genres = jsonData.genre || [];
    const director = Array.isArray(jsonData.director)
        ? jsonData.director[0]?.name || 'Desconocido'
        : jsonData.director?.name || 'Desconocido';
    // Try to get full cast from /fullcredits page
    let cast = (jsonData.actor || []).map((a) => a.name);
    try {
        const creditsUrl = `https://www.imdb.com/title/${imdbId}/fullcredits`;
        const creditsResp = await axios_1.default.get(creditsUrl, { headers, timeout: 15000 });
        const $c = cheerio.load(creditsResp.data);
        const fullCast = [];
        const seen = new Set();
        // Try multiple selectors for different IMDB layouts
        // Selector 1: classic cast_list table
        $c('table.cast_list tr td:nth-child(2) a').each((_, el) => {
            const name = $c(el).text().replace(/\s+/g, ' ').trim();
            if (name && name.length > 1 && !seen.has(name)) {
                seen.add(name);
                fullCast.push(name);
            }
        });
        // Selector 2: newer IMDB layout
        if (fullCast.length === 0) {
            $c('[data-testid="title-cast-item"] a[data-testid="title-cast-item__actor"]').each((_, el) => {
                const name = $c(el).text().replace(/\s+/g, ' ').trim();
                if (name && !seen.has(name)) {
                    seen.add(name);
                    fullCast.push(name);
                }
            });
        }
        // Selector 3: any link inside cast section
        if (fullCast.length === 0) {
            $c('.cast-list a[href*="/name/"]').each((_, el) => {
                const name = $c(el).text().replace(/\s+/g, ' ').trim();
                if (name && name.length > 1 && !seen.has(name)) {
                    seen.add(name);
                    fullCast.push(name);
                }
            });
        }
        // Selector 4: broader fallback - all name links on fullcredits page
        if (fullCast.length === 0) {
            $c('a[href^="/name/nm"]').each((_, el) => {
                const name = $c(el).text().replace(/\s+/g, ' ').trim();
                if (name && name.length > 1 && !seen.has(name)) {
                    seen.add(name);
                    fullCast.push(name);
                }
            });
        }
        console.log(`Found ${fullCast.length} cast members for ${imdbId}`);
        if (fullCast.length > 0)
            cast = fullCast;
    }
    catch (e) {
        console.log('fullcredits fallback:', e.message);
    }
    // Duration
    let duration = 'N/A';
    if (jsonData.duration) {
        const match = jsonData.duration.match(/PT(\d+H)?(\d+M)?/);
        if (match) {
            const hours = match[1] ? parseInt(match[1]) : 0;
            const mins = match[2] ? parseInt(match[2]) : 0;
            duration = hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
        }
    }
    return {
        title,
        year,
        rating,
        votes: parseInt(votes).toLocaleString('es-ES'),
        duration,
        genres,
        description,
        director,
        cast,
        poster,
        imdbId,
        url,
    };
}
// GET /api/movie?url=https://www.imdb.com/title/tt1877514/
app.get('/api/movie', async (req, res) => {
    const { url } = req.query;
    if (!url || typeof url !== 'string') {
        return res.status(400).json({ error: 'Se requiere el parámetro ?url= con la URL de IMDB' });
    }
    const imdbId = extractImdbId(url);
    if (!imdbId) {
        return res.status(400).json({ error: 'URL de IMDB inválida. Debe contener un ID como tt1234567' });
    }
    try {
        const movie = await scrapeImdb(imdbId);
        res.json({ success: true, data: movie });
    }
    catch (error) {
        console.error('Error scraping IMDB:', error.message);
        res.status(500).json({ error: 'No se pudo obtener la información de la película', details: error.message });
    }
});
// POST /api/movie
app.post('/api/movie', async (req, res) => {
    const { url } = req.body;
    if (!url) {
        return res.status(400).json({ error: 'Se requiere { url } en el body' });
    }
    const imdbId = extractImdbId(url);
    if (!imdbId) {
        return res.status(400).json({ error: 'URL de IMDB inválida' });
    }
    try {
        const movie = await scrapeImdb(imdbId);
        res.json({ success: true, data: movie });
    }
    catch (error) {
        res.status(500).json({ error: 'Error al obtener la película', details: error.message });
    }
});
// Serve dashboard
app.get('/', (req, res) => {
    res.sendFile(path_1.default.join(__dirname, '../public/index.html'));
});
app.listen(PORT, () => {
    console.log(`\n🎬 API Películas corriendo en http://localhost:${PORT}`);
    console.log(`📺 Dashboard: http://localhost:${PORT}`);
    console.log(`🔗 API: http://localhost:${PORT}/api/movie?url=https://www.imdb.com/title/tt1877514/\n`);
});
exports.default = app;
