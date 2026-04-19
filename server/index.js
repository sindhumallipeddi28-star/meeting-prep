import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

// --- Production CORS & Handling ---
app.use(cors({ 
    origin: '*', // Allow all for now to ensure simple deploy, refine for production security later
    credentials: true 
}));
app.use(express.json());

// Setup Multer for file uploads
const upload = multer({ dest: 'uploads/' });
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// --- Dynamic Mock State ---
let connectedApps = {
    zoom: false,
    teams: false,
    meet: false
};

const MOCK_MEETINGS = [
    { id: 1, title: 'Q2 Engineering Sync', platform: 'zoom', date: 'Today, 10:00 AM', contact: 'Engineering Team' },
    { id: 2, title: 'Client Feedback Review', platform: 'zoom', date: 'Yesterday, 3:00 PM', contact: 'Sarah Chen' },
    { id: 3, title: 'Design Huddle', platform: 'meet', date: 'Today, 1:00 PM', contact: 'Product Design' },
    { id: 4, title: 'Leadership Offsite Prep', platform: 'teams', date: 'Mon, 9:00 AM', contact: 'Exec Board' },
];

// --- Database (In-Memory) ---
let DB = [];
const DB_PATH = path.join(__dirname, 'interactions.json');
try {
    DB = JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
} catch (e) {
    console.warn('Could not load interactions.json, using empty DB.');
}

// --------------------------------------------
// API ROUTES
// --------------------------------------------

app.get('/api/connections', (req, res) => {
    res.json(connectedApps);
});

// --- OAUTH SIMULATION ---
// Note: In production, these should ideally use process.env.FRONTEND_URL
const getFrontendUrl = (req) => {
    if (process.env.NODE_ENV === 'production') {
        const protocol = req.headers['x-forwarded-proto'] || 'http';
        return `${protocol}://${req.get('host')}`;
    }
    return 'http://localhost:5173';
};

app.get('/api/zoom/connect', (req, res) => {
    res.redirect(`${getFrontendUrl(req)}/api/zoom/callback?code=mock_zoom_oauth_code`);
});
app.get('/api/zoom/callback', (req, res) => {
    connectedApps.zoom = true;
    res.redirect(`${getFrontendUrl(req)}/prepare?connection=zoom_success`);
});

app.get('/api/google/connect', (req, res) => {
    res.redirect(`${getFrontendUrl(req)}/api/google/callback?code=mock_google_oauth_code`);
});
app.get('/api/google/callback', (req, res) => {
    connectedApps.meet = true;
    res.redirect(`${getFrontendUrl(req)}/prepare?connection=meet_success`);
});

app.get('/api/teams/connect', (req, res) => {
    res.redirect(`${getFrontendUrl(req)}/api/teams/callback?code=mock_teams_oauth_code`);
});
app.get('/api/teams/callback', (req, res) => {
    connectedApps.teams = true;
    res.redirect(`${getFrontendUrl(req)}/prepare?connection=teams_success`);
});

app.get('/api/meetings', (req, res) => {
    const available = MOCK_MEETINGS.filter(m => connectedApps[m.platform]);
    res.json({ meetings: available });
});

// --- Ingestion Routes ---
app.post('/api/upload/image', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
    setTimeout(() => {
        res.json({
            success: true,
            extractedText: "Extracted from Whiteboard: Architecture V3 requires shifting the auth service to edge functions. Dependency on legacy gateway must be severed by Q4."
        });
    }, 1500);
});

app.post('/api/upload/audio', upload.single('audio'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No audio uploaded' });
    setTimeout(() => {
        res.json({
            success: true,
            extractedText: "Voice Note Transcript: Okay, so I just got off the call with marketing. They really need the new tracking pixels implemented before the launch campaign next week. That's a huge priority."
        });
    }, 2000);
});

const OLLAMA_GENERATE = 'http://127.0.0.1:11434/api/generate';

app.post(['/api/process/text', '/api/generate-brief'], async (req, res) => {
    const { contactName, meetingTitle, notes, targetLanguage } = req.body;
    const lang = targetLanguage || 'English';

    if (!meetingTitle) {
        return res.status(400).json({ error: 'Missing meetingTitle' });
    }

    try {
        let relevantItems = DB;
        if (contactName) {
            relevantItems = relevantItems.filter(i => i.contactName.toLowerCase().includes(contactName.toLowerCase().split(' ')[0]));
        }

        let retrievedContext = 'No past interaction history found.';
        if (relevantItems.length > 0) {
            const latestK = relevantItems.slice(-5);
            retrievedContext = latestK.map(i => `[${i.date}] ${i.text}`).join('\n');
        }

        const prompt = `You are an elite, strategic AI product manager assistant.
We have an upcoming meeting. Using the interaction history and any notes provided, generate a deterministic, highly polished professional meeting brief.
Do exactly what is asked. Do not hallucinate.

History/Context:
${retrievedContext}

Target Meeting:
Contact/Team: ${contactName || 'General Team'}
Meeting: ${meetingTitle}
Ingested Notes/Files: ${notes || 'None provided.'}

Your output MUST be strictly a RAW JSON object representing this exact schema translated entirely into ${lang}:
{
  "summary": "Clear concise explanation of meeting",
  "keyPoints": ["Key point 1", "Key point 2", "Key point 3"],
  "actionItems": ["Action 1", "Action 2"],
  "performance": "Detailed analysis of communication clarity, participation level, task ownership, and time management."
}
Return ONLY valid JSON. No markdown backticks, no conversational filler.`;

        let briefJson;
        let sourceEngine = '';

        // 1. Try Local Ollama execution
        try {
            const controller = new AbortController();
            const timeout = setTimeout(() => controller.abort(), 6000); 
            const oRes = await fetch(OLLAMA_GENERATE, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ model: 'llama3.2', prompt, stream: false }),
                signal: controller.signal
            });
            clearTimeout(timeout);

            if (!oRes.ok) throw new Error('Ollama failed');
            const oData = await oRes.json();
            briefJson = oData.response.replace(/```json/g, '').replace(/```/g, '').trim();
            sourceEngine = 'Ollama (Local)';
        } catch (e) {
            console.log(`[Local Fallback] Ollama unreachable, firing Groq proxy...`);
            // 2. Fallback to Groq API
            const gRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${GROQ_API_KEY}`
                },
                body: JSON.stringify({
                    model: 'llama3-8b-8192',
                    messages: [{ role: 'system', content: prompt }]
                }),
            });
            if (!gRes.ok) throw new Error('Groq backend also failed');
            const gData = await gRes.json();
            briefJson = gData.choices[0].message.content.replace(/```json/g, '').replace(/```/g, '').trim();
            sourceEngine = 'Groq (Cloud)';
        }

        let payload;
        try {
            payload = JSON.parse(briefJson);
        } catch (e) {
            payload = {
                summary: "Error parsing AI response to JSON.",
                keyPoints: ["System fault"],
                actionItems: ["Verify neural engine outputs"],
                performance: "Analysis failed due to format corruption."
            };
        }

        res.json({ sourceEngine, ...payload });

    } catch (error) {
        console.error('Error in fail-proof AI pipeline:', error.message);
        res.status(503).json({
            sourceEngine: 'Offline Simulator',
            summary: "Backend neural logic was completely unreachable or crashed.",
            keyPoints: ["Ollama timeout", "Groq error"],
            actionItems: ["Check API Keys", "Check Ollama container status"],
            performance: "Cannot analyze."
        });
    }
});

// --- Static Frontend Serving (For Production) ---
const buildPath = path.join(__dirname, '../client/dist');
if (fs.existsSync(buildPath)) {
    app.use(express.static(buildPath));
    app.get('*', (req, res) => {
        if (!req.path.startsWith('/api')) {
            res.sendFile(path.resolve(buildPath, 'index.html'));
        }
    });
}

app.listen(PORT, () => {
    console.log(`🚀 MeetingPrep backend running on http://localhost:${PORT}`);
    if (process.env.NODE_ENV === 'production') {
        console.log(`Serving frontend from: ${buildPath}`);
    }
});

export default app;
