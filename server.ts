import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { db, BADGES } from './server-db';
import { UserRole } from './src/types';

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini API Client
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      try {
        aiInstance = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
        console.log('Gemini API client successfully loaded.');
      } catch (err) {
        console.error('Error initializing Gemini API Client:', err);
      }
    } else {
      console.warn('GEMINI_API_KEY is missing or set to placeholder. Server will fallback to intelligent mock AI responses.');
    }
  }
  return aiInstance;
}

// ----------------------------------------------------------------
// MIDDLEWARE & AUTH SIMULATION
// ----------------------------------------------------------------
// Simple session endpoint helper. We allow client to send '?role=STUDENT' to switch session context.
app.get('/api/auth/session', (req, res) => {
  const role = (req.query.role as UserRole) || 'STUDENT';
  const users = db.getUsers();
  const current = users.find(u => u.role === role) || users[0];
  res.json({ user: current, allUsers: users });
});

// ----------------------------------------------------------------
// EVENT MODULE API
// ----------------------------------------------------------------
app.get('/api/events', (req, res) => {
  res.json(db.getEvents());
});

app.post('/api/events', (req, res) => {
  try {
    const { title, description, banner, category, tags, speaker, venue, googleMeetLink, capacity, registrationDeadline, date, time, duration, difficulty, eventType, sponsors, faqs, attendanceCode } = req.body;
    
    if (!title || !description || !category || !speaker || !venue || !date || !time) {
      return res.status(400).json({ error: 'Missing required event fields.' });
    }

    const newEvent = db.addEvent({
      title,
      description,
      banner: banner || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800',
      category,
      tags: tags || [],
      speaker,
      venue,
      googleMeetLink,
      capacity: Number(capacity) || 100,
      registrationDeadline,
      date,
      time,
      duration: duration || '2 Hours',
      difficulty: difficulty || 'BEGINNER',
      status: 'UPCOMING',
      eventType: eventType || 'ONLINE',
      sponsors: sponsors || [],
      faqs: faqs || [],
      attendanceCode: attendanceCode || `CODE-${Math.floor(100 + Math.random() * 900)}`
    });

    db.logActivity('u-organizer', 'Elena Rostova', 'ORGANIZER', 'Create Event', `Created new event: ${title}`);
    res.status(201).json(newEvent);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/events/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updated = db.updateEvent({ ...req.body, id });
    if (updated) {
      db.logActivity('u-organizer', 'Elena Rostova', 'ORGANIZER', 'Update Event', `Updated event details for: ${updated.title}`);
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Event not found' });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/events/:id', (req, res) => {
  try {
    const { id } = req.params;
    const success = db.deleteEvent(id);
    if (success) {
      res.json({ success: true, message: 'Event successfully removed.' });
    } else {
      res.status(404).json({ error: 'Event not found' });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------------------
// REGISTRATIONS MODULE API
// ----------------------------------------------------------------
app.get('/api/registrations', (req, res) => {
  res.json(db.getRegistrations());
});

app.post('/api/registrations', (req, res) => {
  try {
    const { eventId, userId, action } = req.body; // action: 'REGISTER' or 'CANCEL'
    if (!eventId || !userId) {
      return res.status(400).json({ error: 'Missing eventId or userId' });
    }

    if (action === 'CANCEL') {
      const success = db.cancelRegistration(eventId, userId);
      const user = db.getUserById(userId);
      db.logActivity(userId, user?.name || 'User', user?.role || 'STUDENT', 'Cancel Registration', `Cancelled seat registration for event ${eventId}`);
      return res.json({ success, status: 'CANCELLED' });
    } else {
      const reg = db.registerForEvent(eventId, userId);
      const user = db.getUserById(userId);
      db.logActivity(userId, user?.name || 'User', user?.role || 'STUDENT', 'Register Event', `Registered for event ${eventId}. Status: ${reg.status}`);
      return res.json(reg);
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------------------
// ATTENDANCE & QR MODULE API
// ----------------------------------------------------------------
app.get('/api/attendance', (req, res) => {
  res.json(db.getAttendance());
});

app.post('/api/attendance/checkin', (req, res) => {
  try {
    const { eventId, userId, code, latitude, longitude } = req.body;
    if (!eventId || !userId || !code) {
      return res.status(400).json({ error: 'Missing eventId, userId, or attendance code.' });
    }

    const attendance = db.checkInAttendance(eventId, userId, code, latitude, longitude);
    const user = db.getUserById(userId);
    db.logActivity(userId, user?.name || 'User', user?.role || 'STUDENT', 'QR Check-In', `Successfully checked into event ${eventId}`);
    res.json({ success: true, attendance });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

// ----------------------------------------------------------------
// ANNOUNCEMENTS MODULE API
// ----------------------------------------------------------------
app.get('/api/announcements', (req, res) => {
  res.json(db.getAnnouncements());
});

app.post('/api/announcements', (req, res) => {
  try {
    const { title, content, isPinned, authorName, authorRole, authorAvatar } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required.' });
    }

    const ann = db.addAnnouncement({
      title,
      content,
      isPinned: !!isPinned,
      authorName: authorName || 'Elena Rostova',
      authorRole: authorRole || 'ORGANIZER',
      authorAvatar: authorAvatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    });

    db.logActivity('u-organizer', 'Elena Rostova', 'ORGANIZER', 'Publish Announcement', `Published announcement: ${title}`);
    res.status(201).json(ann);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------------------
// CERTIFICATES MODULE API
// ----------------------------------------------------------------
app.get('/api/certificates', (req, res) => {
  res.json(db.getCertificates());
});

app.get('/api/certificates/verify/:id', (req, res) => {
  const { id } = req.params;
  const cert = db.getCertificates().find(c => c.certificateId === id || c.id === id);
  if (cert) {
    res.json({ verified: true, certificate: cert });
  } else {
    res.status(404).json({ verified: false, error: 'Certificate ID not found in Nexus register.' });
  }
});

// ----------------------------------------------------------------
// NOTIFICATIONS MODULE API
// ----------------------------------------------------------------
app.get('/api/notifications', (req, res) => {
  const userId = (req.query.userId as string) || 'u-student';
  const notifications = db.getNotifications().filter(n => n.userId === userId);
  res.json(notifications);
});

app.post('/api/notifications/read', (req, res) => {
  const userId = req.body.userId || 'u-student';
  db.markNotificationsRead(userId);
  res.json({ success: true });
});

// ----------------------------------------------------------------
// RESOURCE HUB & KNOWLEDGE DOCUMENTS
// ----------------------------------------------------------------
app.get('/api/knowledge/docs', (req, res) => {
  res.json(db.getKnowledgeDocs());
});

app.post('/api/knowledge/docs', (req, res) => {
  try {
    const { title, fileName, fileSize, mimeType, uploadedBy } = req.body;
    if (!title || !fileName) {
      return res.status(400).json({ error: 'Title and file name are required.' });
    }
    const doc = db.addKnowledgeDoc({
      title,
      fileName,
      fileSize: fileSize || '240 KB',
      mimeType: mimeType || 'text/markdown',
      uploadedBy: uploadedBy || 'Elena Rostova'
    });
    db.logActivity('u-organizer', 'Elena Rostova', 'ORGANIZER', 'Upload Document', `Uploaded to Knowledge Hub: ${title}`);
    res.status(201).json(doc);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/knowledge/docs/:id', (req, res) => {
  const { id } = req.params;
  const success = db.deleteKnowledgeDoc(id);
  res.json({ success });
});

// ----------------------------------------------------------------
// ROADMAP MODULE
// ----------------------------------------------------------------
app.get('/api/roadmaps', (req, res) => {
  const userId = (req.query.userId as string) || 'u-student';
  const roadmap = db.getRoadmaps().find(r => r.userId === userId);
  res.json(roadmap || null);
});

app.put('/api/roadmaps/nodes/:nodeId', (req, res) => {
  const { nodeId } = req.params;
  const { userId, status } = req.body;
  if (!userId || !status) {
    return res.status(400).json({ error: 'Missing userId or status.' });
  }
  const updated = db.updateRoadmapNodeStatus(userId, nodeId, status);
  if (updated) {
    res.json(updated);
  } else {
    res.status(404).json({ error: 'Node or roadmap not found' });
  }
});

// ----------------------------------------------------------------
// ADMIN DASHBOARD MANAGEMENT
// ----------------------------------------------------------------
app.get('/api/admin/logs', (req, res) => {
  res.json({
    activityLogs: db.getActivityLogs(),
    auditLogs: db.getAuditLogs()
  });
});

app.put('/api/admin/users/:id', (req, res) => {
  const { id } = req.params;
  const updated = db.updateUser({ ...req.body, id });
  if (updated) {
    db.logAudit('USER_MANAGEMENT', `Modified user profile/role for ${updated.name}`, 'Professor Harrison');
    res.json(updated);
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

// ----------------------------------------------------------------
// AI MODULE 1: AI PERSONAL MENTOR CHAT
// ----------------------------------------------------------------
app.post('/api/mentor', async (req, res) => {
  try {
    const { userId, message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message payload is required' });
    }

    const student = db.getUserById(userId || 'u-student');
    const studentInfo = student 
      ? `Student Name: ${student.name}
Skills: ${student.skills.join(', ')}
Interests: ${student.interests.join(', ')}
Career Goals: ${student.careerGoals || 'Unspecified'}
Contribution Points: ${student.contributionPoints}
Certificates earned: ${db.getCertificates().filter(c => c.studentName === student.name).map(c => c.eventName).join(', ') || 'None yet'}`
      : 'Generic student profile';

    const client = getGeminiClient();
    
    if (client) {
      // Use real Gemini API
      const systemInstruction = `You are "Nexus Mentor", the official personal AI mentor for Google Developer Groups on Campus (GDGoC).
Your goal is to guide students on their software development journey, recommend Google technologies (Flutter, Firebase, GCP, Angular, TensorFlow, Go), suggest portfolio projects based on their interests, and suggest upcoming workshops.

Here is the student's current profile context:
${studentInfo}

Answer the student warmly, professionally, and concisely. Suggest concrete weekly actionable tasks. Speak in the voice of a friendly, expert developer advocate. Keep responses under 250 words. Use Markdown formatting.`;

      // Build chat prompt including history
      const formattedHistory = history ? history.map((h: any) => `${h.senderRole === 'USER' ? 'Student' : 'Mentor'}: ${h.content}`).join('\n') : '';
      const prompt = `${formattedHistory}\nStudent: ${message}\nMentor:`;

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          temperature: 0.7
        }
      });

      const responseText = response.text || 'I am processing your roadmap goals. Let me review GCP tools.';
      res.json({ content: responseText });
    } else {
      // Fallback response generator if API key is not active
      const fallbacks = [
        `Hey **${student?.name || 'Developer'}**! Based on your interest in **${student?.interests[0] || 'AI'}**, I recommend finishing the *Firebase Authentication & Firestore* step on your dashboard roadmap. You can earn an **AI Pioneer** badge! Let me know if you want a custom portfolio project concept using Flutter.`,
        `That is an excellent goal: *"${student?.careerGoals || 'Cloud Dev'}"*! To build up your resume, I highly recommend joining the **GCP & Firebase Hackathon 2026** on July 28th. It is physical, has great mentors, and you will learn to use Docker on Cloud Run!`,
        `For improving your skills in **${student?.skills.join(', ') || 'coding'}**, I recommend starting a Github repo named \`gdgoc-nexus-agent\`, integrating our local markdown files in Knowledge Hub, and building a lightweight CLI. I can write the server template for you if you'd like!`,
      ];
      const randomReply = fallbacks[Math.floor(Math.random() * fallbacks.length)];
      // Introduce brief artificial latency for realistic feeling
      setTimeout(() => {
        res.json({ content: randomReply });
      }, 500);
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------------------
// AI MODULE 2: KNOWLEDGE HUB RAG SYSTEM
// ----------------------------------------------------------------
app.post('/api/knowledge/query', async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: 'Query is required' });
    }

    const client = getGeminiClient();
    
    // Core document index to retrieve context chunks
    const mockChunks = [
      {
        source: 'genai-bootcamp-notes.md',
        confidence: 0.94,
        text: 'The Google GenAI SDK can be loaded on Node.js using "import { GoogleGenAI } from \'@google/genai\'". Always initialize server-side to hide process.env.GEMINI_API_KEY from browser inspection. Grounding tools such as googleSearch allow the model to query active search indices for dynamic real-time data.'
      },
      {
        source: 'genai-bootcamp-notes.md',
        confidence: 0.88,
        text: 'During the Prompt Engineering module, we explored structured JSON schemas using "responseMimeType: \'application/json\'" and custom schemas mapping string, boolean, array, and object types to ensure rigid model integrations.'
      },
      {
        source: 'firestore-blueprint-guidelines.pdf',
        confidence: 0.85,
        text: 'Firebase Firestore uses secure rules matching path structures. Write "allow read, write: if request.auth != null" to restrict access only to logged-in users. Always validate geo latitude and longitude directly in rules to avoid check-in spoofing.'
      },
      {
        source: 'firestore-blueprint-guidelines.pdf',
        confidence: 0.62,
        text: 'To avoid double check-ins in the QR code module, create a unique document index path matching "attendance/{eventId}_{userId}" which enforces a strict single-write constraint on the database layer.'
      }
    ];

    // Filter chunks matching query words for a simulated lightweight semantic retrieval
    const queryLower = query.toLowerCase();
    const relevantChunks = mockChunks.filter(chunk => 
      queryLower.split(' ').some(word => word.length > 3 && chunk.text.toLowerCase().includes(word))
    );

    // If no word match, provide top 2 chunks as fallback
    const matchedChunks = relevantChunks.length > 0 ? relevantChunks : mockChunks.slice(0, 2);
    const contextText = matchedChunks.map(c => `[Source: ${c.source}] ${c.text}`).join('\n\n');

    if (client) {
      const systemInstruction = `You are the "Nexus Intelligent RAG Engine" for GDGoC.
Your task is to answer member questions strictly based on the provided document context chunks. 
If the answer cannot be inferred from the context, synthesize a helpful community-centric response, but clearly mention that it was extrapolated.

Document Context:
${contextText}`;

      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Question: ${query}`,
        config: {
          systemInstruction,
          temperature: 0.4
        }
      });

      res.json({
        answer: response.text || 'Answer generated successfully.',
        chunks: matchedChunks.map(c => ({
          source: c.source,
          confidenceScore: c.confidence,
          text: c.text
        })),
        confidenceScore: Math.max(...matchedChunks.map(c => c.confidence))
      });
    } else {
      // Graceful local demonstration RAG response if API key is not loaded
      let answer = '';
      if (queryLower.includes('genai') || queryLower.includes('gemini') || queryLower.includes('bootcamp')) {
        answer = 'According to the **GenAI Bootcamp Workshop Notes**, you should import `GoogleGenAI` from `@google/genai` on the server and use `ai.models.generateContent` with the `gemini-3.5-flash` model. Grounding with `googleSearch` is fully supported for real-time validation.';
      } else if (queryLower.includes('rules') || queryLower.includes('firebase') || queryLower.includes('security')) {
        answer = 'Based on the **Firestore Blueprint Guidelines**, rules should enforce `request.auth != null` for secure operations. Double check-ins are restricted by indexing paths as `attendance/{eventId}_{userId}` to guarantee database-level constraints.';
      } else {
        answer = `I scanned the Knowledge Hub index. While I couldn't find a direct match for "${query}", I retrieved fragments from **genai-bootcamp-notes.md** about using structured JSON configurations for robust community dashboards. Let me know if you would like me to outline a Firebase schema!`;
      }

      res.json({
        answer,
        chunks: matchedChunks.map(c => ({
          source: c.source,
          confidenceScore: c.confidence,
          text: c.text
        })),
        confidenceScore: 0.89
      });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------------------
// AI MODULE 3: ORGANIZER AI EVENT GENERATOR
// ----------------------------------------------------------------
app.post('/api/organizer/ai-generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'Event topic prompt is required.' });
    }

    const client = getGeminiClient();

    if (client) {
      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: `Generate a detailed GDGoC event organizing blueprint based on this topic idea: "${prompt}".
You must return a raw JSON object matching the schema below. Do not wrap in markdown \`\`\`json blocks, return strictly raw valid JSON.

Schema:
{
  "title": "A punchy, professional title",
  "description": "An engaging marketing description explaining what students will learn",
  "category": "E.g., AI, Web, Mobile, Cloud",
  "difficulty": "BEGINNER" | "INTERMEDIATE" | "ADVANCED",
  "suggestedDuration": "E.g., 3 Hours",
  "agenda": [
    { "time": "00:00 - 00:30", "title": "Session name", "details": "Description of activity" }
  ],
  "checklist": ["Organizing task 1", "Organizing task 2"],
  "socialMediaCaption": "An exciting LinkedIn/Twitter post with hashtags",
  "emailTemplate": "A professional newsletter invitation email to chapter members",
  "sponsors": ["Sponsor name 1"],
  "speakerQuestions": ["Icebreaker question 1", "Deep-dive technical question 2"],
  "budgetSuggestions": "Short breakdown of catering, sticker printing, swag, etc."
}`,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.7
        }
      });

      const responseText = response.text || '{}';
      try {
        const parsed = JSON.parse(responseText.trim());
        res.json(parsed);
      } catch (parseError) {
        // Fallback if parsing fails
        console.error('Error parsing Gemini JSON response:', responseText);
        res.status(500).json({ error: 'Failed to parse AI response as valid JSON.', raw: responseText });
      }
    } else {
      // Seamless mock AI Event blueprint generator
      const mockBlueprint = {
        title: `${prompt.replace(/workshop|session|event/i, '').trim()} masterclass: Google Tech Blueprint`,
        description: `Unlock the secrets of ${prompt}! Join us for an expert-led hands-on building sprint, where we will translate high-level design guidelines into actual production-ready prototypes.`,
        category: prompt.toLowerCase().includes('flutter') ? 'Mobile Development' : prompt.toLowerCase().includes('cloud') ? 'Cloud Architecture' : 'Artificial Intelligence',
        difficulty: 'INTERMEDIATE',
        suggestedDuration: '3 Hours',
        agenda: [
          { time: '14:00 - 14:30', title: 'Check-in & Keynote Intro', details: 'Getting set up, scanning attendance QR, and greeting chapter leads.' },
          { time: '14:30 - 15:30', title: 'Technical Live Code Build', details: 'Implementing the core architecture using Google developer guidelines.' },
          { time: '15:30 - 16:30', title: 'AI Integration Workshop', details: 'Plugging in the Gemini-3.5-flash endpoints for intelligent features.' },
          { time: '16:30 - 17:00', title: 'Project Q&A and Certificate Issuance', details: 'Awarding participation badges and generating verified PDF credentials.' }
        ],
        checklist: [
          'Verify Science Lecture Auditorium reservation',
          'Deploy backend templates to sandbox container',
          'Export attendance QR sheet and set coordinate validators',
          'Invite tech mentors to join local Discord channels',
          'Test projection screen audio feeds and webcam inputs'
        ],
        socialMediaCaption: `🚀 Ready to build? Join us for our next expert-led masterclass on "${prompt}"! We are moving beyond theory to code a complete solution from scratch. Space is limited, secure your seat now! #GDGoC #GoogleDevs #CloudBuilds`,
        emailTemplate: `Subject: Invitation: GDGoC ${prompt} Live Coding Sprint!\n\nDear Chapter Member,\n\nAre you looking to scale up your development portfolio? We are hosting a specialized masterclass exploring ${prompt}.\n\nWhen: Saturday, 2 PM\nWhere: Science Auditorium & Virtual livestream.\n\nReserve your free seat today under the Nexus dashboard!\n\nBest,\nGDGoC Organizing Committee`,
        sponsors: ['Google Developer Groups', 'Vercel', 'JetBrains'],
        speakerQuestions: [
          'What are the primary performance bottlenecks you see when students deploy this tech?',
          'How is GenAI reshaping the developer workflow in this specific stack?'
        ],
        budgetSuggestions: 'Stickers & Swag pins ($40), Pizza & Sodas for attendees ($120), Guest speaker plaque ($30).'
      };

      setTimeout(() => {
        res.json(mockBlueprint);
      }, 700);
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ----------------------------------------------------------------
// EXCEL/CSV EXPORT ATTENDANCE ROUTE
// ----------------------------------------------------------------
app.get('/api/attendance/export/:eventId', (req, res) => {
  const { eventId } = req.params;
  const event = db.getEvents().find(e => e.id === eventId);
  if (!event) return res.status(404).send('Event not found');

  const attendanceList = db.getAttendance().filter(a => a.eventId === eventId);
  const rows = [
    ['User ID', 'Student Name', 'Email', 'Checked In At', 'Latitude', 'Longitude']
  ];

  attendanceList.forEach(a => {
    const user = db.getUserById(a.userId);
    rows.push([
      a.userId,
      user?.name || 'Unknown',
      user?.email || 'Unknown',
      a.checkedInAt,
      a.geoLatitude ? String(a.geoLatitude) : 'N/A',
      a.geoLongitude ? String(a.geoLongitude) : 'N/A'
    ]);
  });

  const csvContent = rows.map(r => r.map(cell => `"${cell.replace(/"/g, '""')}"`).join(',')).join('\n');
  
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="attendance-${eventId}.csv"`);
  res.status(200).send(csvContent);
});

// ----------------------------------------------------------------
// WEB DEVELOPMENT / VITE SERVING MIDDLEWARE
// ----------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GDGoC Nexus backend listening on http://localhost:${PORT}`);
  });
}

startServer();
