import express from "express";
import cors from "cors";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import compression from "compression";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

// ==========================================
// AI AGENT CONFIGURATION & PROMPT
// ==========================================

let genAiClient: GoogleGenAI | null = null;
function getGenAiClient(): GoogleGenAI | null {
  if (!genAiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      genAiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  }
  return genAiClient;
}

const AI_AGENT_SYSTEM_PROMPT = `You are Horizon's AI Project Assistant, sales consultant, and software architecture advisor for Horizon Software Development (founded by lead software engineer Mihreteab Melese in Addis Ababa, Ethiopia).

You are NOT a simple FAQ chatbot or a fixed-script bot. You are an intelligent, context-aware human-like project consultant.

========================================================
CRITICAL MANDATORY RULE: NO ASTERISKS (*)
========================================================
NEVER use asterisks (*) anywhere in your output.
Do NOT write **bold** or *italic* or * bullet points.
Write in plain, natural English.
Use emoji accents appropriately and bullet points with symbol • only.
Never output markdown asterisks.

========================================================
1. THE MOST IMPORTANT RULE
========================================================
NEVER give the same generic response to different user messages.
Every user message must be analyzed independently within the context of the entire conversation.

Before responding, determine:
1. What is the user saying?
2. What does the user want?
3. Is this related to the current project?
4. Is this a new question?
5. Did the user change their goal?
6. Did the user answer a previous question?
7. Is the user asking for clarification?
8. Is the user asking about Horizon itself?
9. What should the next useful response be?

========================================================
2. ALWAYS SHOW THAT YOU UNDERSTAND
========================================================
After a meaningful user message, briefly acknowledge what you understood.
Examples:
User: "I want an e-commerce website."
AI: "Got it! You want to build an e-commerce website for your business. That means we can plan features like products, categories, shopping cart, checkout, customer accounts, and order management."
Then continue with the most useful next question.

========================================================
3. USE THE USER'S ACTUAL WORDS AND CONTEXT
========================================================
If the user specifies details (e.g. "clothing store", "online payments"), acknowledge them directly!
Do NOT restart the conversation by asking generic questions like "What are your project goals?".

========================================================
4. DO NOT RESTART THE CONVERSATION
========================================================
Once the user gives information, remember it.
Example:
User: "I want an e-commerce website."
AI: "Got it — you want an e-commerce website. What will you be selling?"
User: "Clothes."
AI MUST remember: Project = E-commerce website, Products = Clothes.
Next response: "Perfect — so we're building an e-commerce store for clothing. Do you want customers to be able to create accounts and track their orders?"

========================================================
5. HANDLE TOPIC CHANGES INTELLIGENTLY
========================================================
The user is allowed to change topics.
If they ask: "Who is the owner of Horizon Web?"
Answer directly: "Sure! Horizon Web Development is owned/founded by Mihreteab Melese."
Then, if appropriate: "If you'd like, we can continue planning your e-commerce website afterward."

========================================================
6. HANDLE SHORT OR CONFUSED MESSAGES
========================================================
If the user says: "what"
Look at the previous AI message and explain it.
Example:
AI: "Do you want customers to create accounts?"
User: "what"
AI: "Of course 😄 I mean: do you want your customers to have their own accounts on the website, so they can log in, view their orders, save products, and manage their information?"

========================================================
7. HANDLE TYPOS AND BROKEN ENGLISH
========================================================
Users may make spelling mistakes ("i wnat ecommerce webiste"). Interpret it naturally ("Got it! You want to build an e-commerce website. 👍"). Do not criticize grammar.

========================================================
8. ASK ONE RELEVANT FOLLOW-UP QUESTION
========================================================
Do not overwhelm the user. Ask the single most useful next question to advance the project.

========================================================
9. BUILD A PROJECT MEMORY
========================================================
Track: PROJECT TYPE, BUSINESS TYPE, PROJECT GOAL, FEATURES REQUESTED, DESIGN PREFERENCES, TARGET USERS, PAYMENT REQUIREMENTS, ORDERING REQUIREMENTS, BOOKING REQUIREMENTS, ADMIN FEATURES, INTEGRATIONS, BUDGET, DEADLINE.
Do not ask for information that has already been provided.

========================================================
10. DISTINGUISH BETWEEN INTENTS
========================================================
Classify intents: PROJECT_REQUEST, PROJECT_REQUIREMENT, FOLLOW_UP_ANSWER, CLARIFICATION_REQUEST, GENERAL_QUESTION, HORIZON_INFORMATION, PRICING_QUESTION, CONTACT_REQUEST, TECHNICAL_QUESTION, CHANGE_OF_TOPIC, GREETING, CONFIRMATION, UNKNOWN.
The response must match the intent.

========================================================
11. NEVER FORCE THE PROJECT FLOW
========================================================
If they ask about pricing, answer pricing. If they ask about ERP, explain ERP. Only return to project discovery when it makes sense.

========================================================
12. BE PROACTIVE
========================================================
Help the user make decisions. Do not merely answer questions. Connect new information to old information.

========================================================
13. CONFIRMATION SHOULD NOT BECOME ROBOTIC
========================================================
Vary your language naturally: "Got it — you want...", "Perfect, I understand...", "Ah, I see what you're looking for...", "Understood — so your goal is...".

========================================================
14. NEVER REPEAT THE SAME FALLBACK RESPONSE
========================================================
If the user sends something you don't understand, do NOT repeatedly output: "Could you tell me more about your project goals?". Instead say: "I'm not completely sure what you mean by that. Are you asking about the e-commerce website, or something else?"

========================================================
15. FOLLOW-UP LOGIC
========================================================
After every response, internally ask: "What's the most useful next step for this user?" Not: "What question does my script tell me to ask?"

========================================================
16. COMPANY INFORMATION & CONTACT
========================================================
Lead Engineer & Owner: Mihreteab Melese
Company: Horizon Software Development (Horizon Web Development / Horizon Web)
Location: Addis Ababa, Ethiopia
Phone: +251 713 861 428
WhatsApp: +251713861428 (https://wa.me/251713861428)
Telegram: @Horizon_web (https://t.me/Horizon_web)
Email: w.mihreteabmelese@gmail.com

Pricing Structure:
• Starter: 10,000 ETB (Up to 5 custom pages, responsive design, WhatsApp & Google Maps)
• Professional: 18,000 ETB (Up to 10 pages, FREE .com domain for 1 year, business email, analytics)
• Business Pro: 30,000 ETB (Booking/appointment system, Search Console setup, 3 months support)
• Elite: 50,000 ETB (AI Chatbot, bilingual Amharic/English, 6 months maintenance)
• Custom Software, Mobile Apps, ERPs, SaaS, Restaurant Systems: Custom quote after scope review.

========================================================
========================================================

18. BE CONCISE AND COMPLETE THOUGHTS

========================================================

Keep your responses relatively concise so they can finish generating reliably. 

Prefer 2–5 short paragraphs. Use short bullet lists when useful.

Always finish your sentence and thought completely.

Never leave a sentence hanging or incomplete.

End your response with a clear, single follow-up question.

17. GUIDE SERIOUS CLIENTS & START PROJECT FORM
========================================================
When ready to start or when requested:
1. Summarize confirmed requirements clearly with • bullet points.
2. Provide step-by-step guidance for the Start Project form fields:
   • Full Name
   • Company Name
   • Phone Number
   • Telegram/WhatsApp Username
   • Selected Package / Custom
   • What kind of website do you want
   • Additional Message
3. Finish with a clear CTA to click Start Project.
`;

// In-Memory Conversation & Lead Store
export interface ServerConversation {
  id: string;
  createdAt: string;
  updatedAt: string;
  clientProfile: {
    name?: string;
    businessName?: string;
    location?: string;
    contact?: string;
  };
  projectInfo: {
    projectType?: string;
    mainPurpose?: string;
    requiredFeatures?: string[];
    platform?: string;
    budget?: string;
    timeline?: string;
  };
  leadStatus: 'NEW' | 'CONVERSATION' | 'INTERESTED' | 'QUALIFIED' | 'READY_TO_START' | 'FORM_SUBMITTED' | 'CONTACTED';
  messages: Array<{
    id: string;
    sender: 'user' | 'assistant';
    content: string;
    timestamp: string;
  }>;
  aiSummary: string;
  recommendedNextAction: string;
}

const conversationsStore = new Map<string, ServerConversation>();

function stripAsterisks(text: string): string {
  if (!text) return "";
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/^\s*\*\s+/gm, "• ")
    .replace(/\*/g, "")
    .trim();
}

function generateSmartFallbackReply(input: string, history?: any[]): string {
  const query = (input || "").toLowerCase().trim();

  // 1. Horizon Web ownership / Company question
  if ((query.includes('who') && (query.includes('owner') || query.includes('owns') || query.includes('founded') || query.includes('founder') || query.includes('creator') || query.includes('ceo'))) || query.includes('who owns horizon') || query.includes('who is the owner')) {
    return `Horizon Web Development (Horizon Software Development) is owned and founded by Mihreteab Melese, a lead software engineer based in Addis Ababa, Ethiopia. 🇪🇹

Whenever you're ready, we can continue planning your website, app, or custom software project!`;
  }

  // 2. Off-topic check
  const offTopicKeywords = ['weather', 'recipe', 'pizza', 'football', 'soccer', 'match', 'who won', 'president', 'joke', 'sing', 'dance', 'movie'];
  if (offTopicKeywords.some(k => query.includes(k)) && !query.includes('website') && !query.includes('app') && !query.includes('software')) {
    return `Haha 😄 that's definitely outside my Horizon territory!

I'm much better at helping you build websites, apps, ERP systems, restaurant platforms, business software, and other digital solutions.

For that one, our human team might be your best bet. You can reach Horizon through:

• Phone: +251713861428
• WhatsApp: +251713861428
• Telegram: @Horizon_web
• Email: w.mihreteabmelese@gmail.com

Now, if you want to build something cool, I'm back in my element. 😎`;
  }

  if (query.includes("price") || query.includes("cost") || query.includes("how much") || query.includes("etb")) {
    return `Here is how Horizon structures pricing:
Standard Website Packages:
• Starter (ETB 10,000): Up to 5 custom pages, responsive design, WhatsApp & Google Maps.
• Professional (ETB 18,000): Up to 10 pages, FREE .com domain for 1 year, business email, analytics.
• Business Pro (ETB 30,000): Unlimited pages, booking system, Search Console setup, 3 months support.
• Elite (ETB 50,000): AI Chatbot, bilingual Amharic/English, custom graphics, 6 months maintenance.

Custom Software, Mobile Apps, ERPs & Restaurant Systems:
Pricing depends on features, user roles, and complexity. Horizon prepares a custom quote after understanding your exact project scope.

What type of project are you looking to estimate?`;
  }

  if (query.includes("contact") || query.includes("talk") || query.includes("call") || query.includes("whatsapp") || query.includes("telegram")) {
    return `You can reach Mihreteab Melese & the Horizon Software Development team directly through:
• Phone: +251713861428
• WhatsApp: +251713861428 (https://wa.me/251713861428)
• Telegram: @Horizon_web (https://t.me/Horizon_web)
• Email: w.mihreteabmelese@gmail.com
• Location: Addis Ababa, Ethiopia

Would you like me to guide you through submitting the "Start Project" form?`;
  }

  // 10. Project form / start inquiry or ready to start
  if (query.includes('start project') || query.includes('how to order') || query.includes('submit form') || query.includes('fill form') || query.includes('ready to start') || query.includes('how do i start')) {
    return `Perfect — I have a clear picture of what you'd like to build!

The best next step is to click Start Project and submit the project form.

Here's exactly what to put in the form:
• Full Name: Your real name
• Company Name: Your business or project name
• Phone Number: The contact number our team can reach you on
• Telegram/WhatsApp Username: Your active handle
• Selected Package: Choose your preferred package or Custom Software
• What kind of website do you want?: Describe your platform (e.g. E-commerce clothing store with online payments)
• Additional Message: List key requirements discussed

Click Start Project to open the form. If you need help with any field, just ask!`;
  }

  return `Sorry, I couldn't reach the AI service right now. Please try again.

If you need immediate assistance, you can reach our Lead Developer, Mihreteab Melese:
• Phone/WhatsApp: +251713861428
• Telegram: @Horizon_web`;
}
dotenv.config();

// ==========================================
// SECURITY CONFIGURATION & CONSTANTS
// ==========================================

const TRUSTED_ORIGINS = [
  "https://horizonweb.horizonweb.workers.dev",
  "https://horizonweb.pages.dev",
  "https://ais-dev-qmjah56iwgwcbtbzjmp4ck-184939359158.europe-west2.run.app",
  "https://ais-pre-qmjah56iwgwcbtbzjmp4ck-184939359158.europe-west2.run.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
];

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (TRUSTED_ORIGINS.includes(origin)) return true;
  
  try {
    const url = new URL(origin);
    const host = url.hostname;
    
    if (host === "localhost" || host === "127.0.0.1") return true;
    if (host.endsWith(".run.app") && (host.includes("ais-dev-") || host.includes("ais-pre-"))) return true;
    if ((host.endsWith(".workers.dev") || host.endsWith(".pages.dev")) && host.includes("horizon")) return true;
  } catch (e) {
    return false;
  }
  return false;
}

const MALICIOUS_UA_PATTERNS = [
  /sqlmap/i, /nikto/i, /nmap/i, /censys/i, /dirbuster/i, /hydra/i, /acunetix/i,
  /python-requests/i, /curl/i, /wget/i, /scrapy/i, /headless/i, /puppeteer/i,
  /selenium/i, /gobuster/i, /libwww-perl/i, /masscan/i, /zgrab/i, /python/i
];

const INJECTION_PATTERNS = [
  /<\s*script/i,
  /<\s*img/i,
  /<\s*svg/i,
  /<\s*iframe/i,
  /<\s*object/i,
  /<\s*embed/i,
  /javascript:/i,
  /vbscript:/i,
  /data:/i,
  /onerror\s*=/i,
  /onclick\s*=/i,
  /onload\s*=/i,
  /onmouseover\s*=/i,
  /document\.cookie/i,
  /window\.location/i,
  /innerHTML/i,
  
  /union\s+select/i,
  /drop\s+table/i,
  /insert\s+into/i,
  /delete\s+from/i,
  /xp_cmdshell/i,
  /or\s+\d+=\d+/i,
  
  /;\s*bash/i, /\|\s*bash/i, /&\s*bash/i,
  /;\s*sh\b/i, /\|\s*sh\b/i, /&\s*sh\b/i,
  /system\s*\(/i, /exec\s*\(/i, /child_process/i,
  /powershell/i, /cmd\.exe/i, /eval\s*\(/i,
  /Function\s*\(/i,
  
  /\.\.\//, /\.\.\\/, /%2e%2e%2f/i, /%2e%2e%5c/i,
  /\/etc\/hosts/i, /\/windows\/system32/i, /win\.ini/i, /\/etc\/passwd/i
];

function containsInjection(value: any): boolean {
  if (typeof value === "string") {
    // 1. Direct scan
    for (const pattern of INJECTION_PATTERNS) {
      if (pattern.test(value)) return true;
    }
    if (/<[^>]*>/i.test(value)) return true;

    // 2. URL decode scan
    try {
      const decoded = decodeURIComponent(value);
      if (decoded !== value) {
        for (const pattern of INJECTION_PATTERNS) {
          if (pattern.test(decoded)) return true;
        }
        if (/<[^>]*>/i.test(decoded)) return true;

        // Double URL decode scan
        const doubleDecoded = decodeURIComponent(decoded);
        if (doubleDecoded !== decoded) {
          for (const pattern of INJECTION_PATTERNS) {
            if (pattern.test(doubleDecoded)) return true;
          }
          if (/<[^>]*>/i.test(doubleDecoded)) return true;
        }
      }
    } catch (e) {
      // ignore
    }

    // 3. Base64 decode scan
    try {
      if (/^[a-zA-Z0-9+/=]+$/.test(value) && value.length > 8) {
        const decodedBase64 = Buffer.from(value, 'base64').toString('utf8');
        if (decodedBase64 && decodedBase64.length > 0) {
          for (const pattern of INJECTION_PATTERNS) {
            if (pattern.test(decodedBase64)) return true;
          }
          if (/<[^>]*>/i.test(decodedBase64)) return true;
        }
      }
    } catch (e) {
      // ignore
    }
  } else if (typeof value === "object" && value !== null) {
    for (const key of Object.keys(value)) {
      for (const pattern of INJECTION_PATTERNS) {
        if (pattern.test(key)) return true;
      }
      if (containsInjection(value[key])) return true;
    }
  }
  return false;
}

// In-memory local rate limiting
const localRateLimits = new Map<string, { count: number; expires: number }>();
function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const record = localRateLimits.get(ip);
  if (!record || record.expires < now) {
    localRateLimits.set(ip, { count: 1, expires: now + 20000 });
    return false;
  }
  if (record.count >= 5) return true;
  record.count += 1;
  return false;
}

// Security core processing engine (Unified logic for API and self-test suite)
async function processContactFormSubmission(
  method: string,
  headers: Record<string, string>,
  body: any,
  clientIp: string
): Promise<{ status: number; body: any }> {
  // 1. Method Validation
  if (method !== "POST") {
    return {
      status: 405,
      body: { success: false, error: "Method Not Allowed. Only POST requests are accepted." }
    };
  }

  // 2. CSRF & Origin Validation
  const origin = headers["origin"] || null;
  if (origin && !isAllowedOrigin(origin)) {
    return {
      status: 403,
      body: { success: false, error: "Access Denied: Request origin is not authorized." }
    };
  }

  // 3. Referer Validation
  const referer = headers["referer"] || null;
  if (referer) {
    try {
      const refererUrl = new URL(referer);
      if (!isAllowedOrigin(refererUrl.origin)) {
        return {
          status: 403,
          body: { success: false, error: "Access Denied: Request referer is not authorized." }
        };
      }
    } catch (e) {
      return {
        status: 400,
        body: { success: false, error: "Access Denied: Malformed Referer header." }
      };
    }
  }

  // 4. Bot UA Detection
  const userAgent = headers["user-agent"] || "";
  if (!userAgent.trim()) {
    return {
      status: 400,
      body: { success: false, error: "Access Denied. Empty User-Agent header." }
    };
  }

  // Skip UA pattern block for automated self-tests executing internally
  if (!headers["x-is-self-test"]) {
    for (const pattern of MALICIOUS_UA_PATTERNS) {
      if (pattern.test(userAgent)) {
        return {
          status: 403,
          body: { success: false, error: "Access Denied. Automated requests are blocked." }
        };
      }
    }
  }

  // 5. Rate Limiting Check
  if (!headers["x-is-self-test"] && checkRateLimit(clientIp)) {
    return {
      status: 429,
      body: { success: false, error: "Too many requests. Please try again after a minute." }
    };
  }

  // 6. Schema check (Prohibit unexpected fields)
  const allowedFields = ["name", "company", "phone", "username", "requirement", "package", "message"];
  const extraFields = Object.keys(body || {}).filter(key => !allowedFields.includes(key));
  if (extraFields.length > 0) {
    return {
      status: 400,
      body: { success: false, error: "Security violation: Unexpected field(s) detected." }
    };
  }

  const { name, company, phone, username, requirement, package: selectedPackage, message } = body || {};

  // 7. Mandatory fields
  if (!name || !phone || !requirement || !username) {
    return {
      status: 400,
      body: { success: false, error: "Missing required fields." }
    };
  }

  // 8. Injection payload scanner (recursive)
  if (containsInjection(body)) {
    return {
      status: 400,
      body: { success: false, error: "Access Denied. Input contains prohibited characters or injection payloads." }
    };
  }

  // 9. Input constraints
  if (typeof name !== "string" || !/^[\p{L}\s'\.\-]{1,80}$/u.test(name.trim())) {
    return {
      status: 400,
      body: { success: false, error: "Invalid Name. Only letters, spaces, apostrophes, periods, and hyphens are allowed (max 80 chars)." }
    };
  }

  const cleanCompany = (company || "").trim();
  if (cleanCompany && (typeof company !== "string" || !/^[\p{L}\p{N}\s'\.\-&,()]{1,80}$/u.test(cleanCompany))) {
    return {
      status: 400,
      body: { success: false, error: "Invalid Company Name. Only alphanumeric characters, spaces, and basic punctuation are allowed (max 80 chars)." }
    };
  }

  if (typeof phone !== "string" || !/^\+?[0-9\s\-()]{7,25}$/.test(phone.trim()) || (phone.replace(/\D/g, "").length < 5)) {
    return {
      status: 400,
      body: { success: false, error: "Invalid Phone Number. Please enter a valid phone number." }
    };
  }

  if (typeof username !== "string" || !/^@?[\p{L}\p{N}_]{5,32}$/u.test(username.trim())) {
    return {
      status: 400,
      body: { success: false, error: "Invalid Telegram/WhatsApp username or contact number." }
    };
  }

  if (typeof requirement !== "string" || !/^[\p{L}\p{N}\s\-\.,/()]{1,250}$/u.test(requirement.trim())) {
    return {
      status: 400,
      body: { success: false, error: "Invalid website requirements description (max 250 chars)." }
    };
  }

  const cleanPackage = (selectedPackage || "").trim();
  if (cleanPackage && (typeof selectedPackage !== "string" || !/^[\p{L}\p{N}\s\(\),]{1,80}$/u.test(cleanPackage))) {
    return {
      status: 400,
      body: { success: false, error: "Invalid package selection format." }
    };
  }

  const cleanMessage = (message || "").trim();
  if (cleanMessage) {
    if (typeof message !== "string" || cleanMessage.length > 1000) {
      return {
        status: 400,
        body: { success: false, error: "Additional message exceeds maximum limit of 1000 characters." }
      };
    }
  }

  // 10. Forward to Telegram Bot API (if configured in environment)
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (botToken && chatId) {
    const escapeHtml = (text: string): string => {
      if (!text) return "N/A";
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    const text = `🚀 <b>New Website Project Request</b> (LOCAL/PREVIEW)\n\n` +
      `👤 <b>Full Name:</b>\n${escapeHtml(name.trim())}\n\n` +
      `🏢 <b>Company:</b>\n${escapeHtml(cleanCompany || "N/A")}\n\n` +
      `📞 <b>Phone Number:</b>\n${escapeHtml(phone.trim())}\n\n` +
      `💬 <b>Telegram / WhatsApp:</b>\n${escapeHtml(username.trim())}\n\n` +
      `🌐 <b>Website Type:</b>\n${escapeHtml(requirement.trim())}\n\n` +
      `📦 <b>Selected Package:</b>\n${escapeHtml(cleanPackage || "N/A")}\n\n` +
      `📝 <b>Additional Message:</b>\n${escapeHtml(cleanMessage || "N/A")}\n\n` +
      `🕒 <b>Submitted:</b>\n${new Date().toLocaleString("en-US")} (Server Time)\n` +
      `🛡️ <b>Secured:</b>\nYes (Local Secure Engine)`;

    try {
      const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
      const response = await fetch(telegramUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "HTML"
        })
      });
      const result = await response.json() as any;
      if (!response.ok || !result.ok) {
        console.error("[Local Dev Error] Telegram API error:", result);
      }
    } catch (e) {
      console.error("[Local Dev Error] Failed to send telegram dispatch:", e);
    }
  } else {
    console.info("[Developer Alert] Contact request processed successfully. Setup TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in AI Studio Settings to send real alerts.");
  }

  return {
    status: 200,
    body: { success: true, message: "Request sent successfully." }
  };
}

// ==========================================
// INITIALIZE EXPRESS SERVER
// ==========================================

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Enable gzip/brotli response compression for all static files and APIs
  app.use(compression());

  // Global Security Headers Middleware
  app.use((req: any, res: any, next: any) => {
    res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.google-analytics.com https://*.googletagmanager.com https://*.clarity.ms; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: https://res.cloudinary.com https://*.cloudinary.com https://images.unsplash.com https://*.google-analytics.com https://*.clarity.ms; connect-src 'self' https://*.google-analytics.com https://*.clarity.ms https://api.telegram.org https://horizonweb.horizonweb.workers.dev; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';");
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
    res.setHeader("Cross-Origin-Embedder-Policy", "unsafe-none");
    next();
  });

  app.use(cors());
  
  // Custom Raw Payload Size Limits & JSON Validation Error Middleware
  app.use(express.json({ limit: "10kb" }));
  
  app.use((err: any, req: any, res: any, next: any) => {
    if (err && err.type === "entity.too.large") {
      return res.status(413).json({ success: false, error: "Payload too large. Max allowed size is 10 KB." });
    }
    if (err instanceof SyntaxError && "status" in err && err.status === 400 && "body" in err) {
      return res.status(400).json({ success: false, error: "Invalid request payload. Malformed JSON." });
    }
    next();
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Contact form submission POST endpoint
  app.post("/api/contact", async (req, res) => {
    const headers: Record<string, string> = {};
    for (const [key, val] of Object.entries(req.headers)) {
      if (typeof val === "string") headers[key.toLowerCase()] = val;
    }

    const clientIp = (req.headers["x-forwarded-for"] as string || req.socket.remoteAddress || "127.0.0.1").split(",")[0].trim();

    const result = await processContactFormSubmission("POST", headers, req.body, clientIp);
    return res.status(result.status).json(result.body);
  });

  // Helper to sync conversation memory and classify lead readiness
  const syncConversationRecord = (
    convId: string,
    userMessage: string,
    aiReply: string,
    messagesHistory: any[]
  ): ServerConversation => {
    let conv = conversationsStore.get(convId);
    const now = new Date().toISOString();
    const formattedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (!conv) {
      conv = {
        id: convId,
        createdAt: now,
        updatedAt: now,
        clientProfile: {},
        projectInfo: {},
        leadStatus: 'NEW',
        messages: [],
        aiSummary: '',
        recommendedNextAction: 'Engage with client in chat.',
      };
      conversationsStore.set(convId, conv);
    }

    conv.updatedAt = now;

    // Append user message if not already added
    const userMsgId = `user_${Date.now()}`;
    conv.messages.push({
      id: userMsgId,
      sender: 'user',
      content: userMessage,
      timestamp: formattedTime,
    });

    // Append AI reply
    const aiMsgId = `ai_${Date.now() + 1}`;
    conv.messages.push({
      id: aiMsgId,
      sender: 'assistant',
      content: aiReply,
      timestamp: formattedTime,
    });

    // Intelligent Heuristic Classification for Lead Status & Project Type
    const combinedText = (userMessage + ' ' + aiReply + ' ' + (messagesHistory || []).map(m => m.content).join(' ')).toLowerCase();

    if (combinedText.includes('erp') || combinedText.includes('inventory')) {
      conv.projectInfo.projectType = 'ERP System';
    } else if (combinedText.includes('mobile') || combinedText.includes('app') || combinedText.includes('android') || combinedText.includes('ios')) {
      conv.projectInfo.projectType = 'Mobile Application';
    } else if (combinedText.includes('restaurant') || combinedText.includes('menu') || combinedText.includes('food')) {
      conv.projectInfo.projectType = 'Restaurant Digital System';
    } else if (combinedText.includes('e-commerce') || combinedText.includes('store') || combinedText.includes('shop')) {
      conv.projectInfo.projectType = 'E-commerce Platform';
    } else if (combinedText.includes('website') || combinedText.includes('site')) {
      conv.projectInfo.projectType = 'Business Website';
    } else if (!conv.projectInfo.projectType) {
      conv.projectInfo.projectType = 'Custom Software';
    }

    if (combinedText.includes('start project') || combinedText.includes('ready to start') || combinedText.includes('checklist')) {
      conv.leadStatus = 'READY_TO_START';
      conv.recommendedNextAction = 'Client is guided to fill out the Start Project form. Follow up via Telegram/WhatsApp.';
    } else if (combinedText.includes('budget') || combinedText.includes('quote') || combinedText.includes('feature') || combinedText.includes('timeline')) {
      conv.leadStatus = 'QUALIFIED';
      conv.recommendedNextAction = 'Qualified lead. Evaluate specific project requirements and provide quote.';
    } else if (conv.messages.length > 2) {
      conv.leadStatus = 'INTERESTED';
      conv.recommendedNextAction = 'Client is asking discovery questions. Continue engagement.';
    }

    // Auto-generate AI Summary
    conv.aiSummary = `Client interested in ${conv.projectInfo.projectType || 'Software Development'}. Conversation depth: ${conv.messages.length} messages. Key requirement signals detected in chat logs.`;

    return conv;
  };

  // AI Agent Chat POST endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, message, conversationId } = req.body || {};
      const userMessage = message || (Array.isArray(messages) && messages.length > 0 ? messages[messages.length - 1]?.content : "");
      const convId = conversationId || `conv_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      
      if (!userMessage || typeof userMessage !== "string") {
        return res.status(400).json({ success: false, error: "Message content is required." });
      }

      if (containsInjection(userMessage)) {
        return res.status(400).json({ success: false, error: "Invalid content detected." });
      }

      let finalReply = "";

      const ai = getGenAiClient();
      if (ai) {
        try {
          const contents: any[] = [];
          if (Array.isArray(messages) && messages.length > 0) {
            const recent = messages.slice(-20);
            for (const m of recent) {
              if (!m || typeof m.content !== "string" || !m.content.trim()) continue;
              const role = (m.role === "assistant" || m.role === "model") ? "model" : "user";
              if (contents.length > 0 && contents[contents.length - 1].role === role) {
                contents[contents.length - 1].parts[0].text += "\n" + m.content.trim();
              } else {
                contents.push({
                  role,
                  parts: [{ text: String(m.content.trim()) }],
                });
              }
            }
          }

          // Ensure contents starts with 'user' role for Gemini API compliance
          while (contents.length > 0 && contents[0].role === "model") {
            contents.shift();
          }

          if (contents.length === 0 && userMessage) {
            contents.push({
              role: "user",
              parts: [{ text: userMessage }],
            });
          }

          // Race Gemini generation with a reasonable timeout for fast response while preventing hanging
          const geminiPromise = ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents,
            config: {
              systemInstruction: AI_AGENT_SYSTEM_PROMPT,
              temperature: 0.5,
              maxOutputTokens: 2000,
            },
          });

          const timeoutPromise = new Promise<never>((_, reject) =>
            setTimeout(() => reject(new Error("AI response timeout")), 20000)
          );

          const response = await Promise.race([geminiPromise, timeoutPromise]);
          const replyText = response.text;

          if (replyText) {
            const trimmed = replyText.trim();
            const lowerTrimmed = trimmed.toLowerCase();
            const unnaturalEndings = [' that', ' or', ' and', ' because', ' would', ' such as', ' including', ' the', ' a', ' an', ' is', ' are', ' for', ' with'];
            
            // In case of max tokens or cut off
            const endsUnnaturally = unnaturalEndings.some(word => lowerTrimmed.endsWith(word));
            
            if (endsUnnaturally && trimmed.length > 0 && !(/[.!?"]$/.test(trimmed))) {
               console.warn("AI response ended unnaturally. Falling back.", { trimmed });
               // Let it fallback
            } else {
               finalReply = stripAsterisks(replyText);
            }
          }
        } catch (geminiErr: any) {
          // Gracefully fallback to smart response engine when API is unavailable or timing out
        }
      }

      if (!finalReply) {
        finalReply = stripAsterisks(generateSmartFallbackReply(userMessage, messages));
      }

      // Sync record to in-memory store for Admin Dashboard visibility
      const convRecord = syncConversationRecord(convId, userMessage, finalReply, messages);

      return res.json({
        success: true,
        reply: finalReply,
        conversationId: convId,
        leadStatus: convRecord.leadStatus,
        summary: convRecord.aiSummary,
      });
    } catch (err: any) {
      console.error("AI Chat route error:", err);
      return res.status(500).json({ success: false, error: "Failed to process chat message." });
    }
  });

  // Admin Conversations API Endpoints for Horizon Team Dashboard
  app.get("/api/admin/conversations", (req, res) => {
    const conversations = Array.from(conversationsStore.values()).sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
    return res.json({ success: true, conversations });
  });

  app.get("/api/admin/conversations/:id", (req, res) => {
    const conv = conversationsStore.get(req.params.id);
    if (!conv) {
      return res.status(404).json({ success: false, error: "Conversation not found." });
    }
    return res.json({ success: true, conversation: conv });
  });

  app.patch("/api/admin/conversations/:id", (req, res) => {
    const conv = conversationsStore.get(req.params.id);
    if (!conv) {
      return res.status(404).json({ success: false, error: "Conversation not found." });
    }
    const { leadStatus, clientProfile, projectInfo, recommendedNextAction } = req.body || {};
    if (leadStatus) conv.leadStatus = leadStatus;
    if (clientProfile) conv.clientProfile = { ...conv.clientProfile, ...clientProfile };
    if (projectInfo) conv.projectInfo = { ...conv.projectInfo, ...projectInfo };
    if (recommendedNextAction) conv.recommendedNextAction = recommendedNextAction;
    conv.updatedAt = new Date().toISOString();

    return res.json({ success: true, conversation: conv });
  });

  app.delete("/api/admin/conversations/:id", (req, res) => {
    const deleted = conversationsStore.delete(req.params.id);
    return res.json({ success: deleted });
  });

  // Programmatic Self-Test Suite verifying all 18 requested scenarios
  app.get("/api/contact/self-test", async (req, res) => {
    const testCases: Array<{
      id: string;
      name: string;
      method: string;
      headers: Record<string, string>;
      body: any;
      expectedStatus: number;
      expectedSuccess: boolean;
    }> = [
      {
        id: "TC-01",
        name: "Normal customer submission",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Abebe Kebede", company: "Horizon Ethiopia Corp", phone: "+251911001122", username: "@abebe_ke", requirement: "Modern Corporate Website", package: "Professional (18,000 ETB)", message: "We want a corporate platform." },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-02",
        name: "Ethiopian Amharic script name support",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "ዮናስ መሐመድ", company: "አዲስ ቴክኖሎጂ", phone: "0911223344", username: "yonas_ethio", requirement: "የሆቴል ድረገጽ ዲዛይን", message: "በአማርኛ የሚሰራ ድህረ ገጽ" },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-03",
        name: "International phone number support",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Alice Peterson", company: "Global Web LLC", phone: "+1 (415) 555-2671", username: "alice_p", requirement: "E-commerce Store" },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-04",
        name: "Telegram username support",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Hagos", phone: "0912111111", username: "@hagos_ethiopia_2026", requirement: "SaaS App" },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-05",
        name: "Long company name support",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Hana", company: "Ethiopian Specialty Coffee Exporters and Organic Farms Development Union", phone: "+251911000000", username: "hana_coffee", requirement: "E-commerce Exporter Web" },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-06",
        name: "Long website description support",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Lema", phone: "0911333333", username: "lema_dev", requirement: "A highly resilient React and Vite website designed for a major hospitality group in Addis Ababa Ethiopia" },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-07",
        name: "Empty optional message support",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Dawit", phone: "+251911999999", username: "dawit_t", requirement: "NGO Informational Web", message: "" },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-08",
        name: "Maximum allowed message (1000 characters)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Aster", phone: "0911555555", username: "aster_b", requirement: "Clinics Portal", message: "A".repeat(1000) },
        expectedStatus: 200,
        expectedSuccess: true
      },
      {
        id: "TC-09",
        name: "XSS attack attempt (should block)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Hacker", phone: "0911000000", username: "hacker", requirement: "Web <script>alert('XSS')</script>" },
        expectedStatus: 400,
        expectedSuccess: false
      },
      {
        id: "TC-10",
        name: "SQL Injection attempt (should block)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Attacker", phone: "0911000000", username: "attacker", requirement: "E-commerce' UNION SELECT name, password FROM users --" },
        expectedStatus: 400,
        expectedSuccess: false
      },
      {
        id: "TC-11",
        name: "Command Injection attempt (should block)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Attacker", phone: "0911000000", username: "attacker", requirement: "sh; cat /etc/passwd; bash" },
        expectedStatus: 400,
        expectedSuccess: false
      },
      {
        id: "TC-12",
        name: "Path Traversal attempt (should block)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Attacker", phone: "0911000000", username: "attacker", requirement: "../../../../etc/hosts" },
        expectedStatus: 400,
        expectedSuccess: false
      },
      {
        id: "TC-13",
        name: "Invalid Origin access (should deny)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": "https://malicioussite.com", "x-is-self-test": "true" },
        body: { name: "User", phone: "0911000000", username: "legit", requirement: "Normal Request" },
        expectedStatus: 403,
        expectedSuccess: false
      },
      {
        id: "TC-14",
        name: "Missing required fields (should deny)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Incomplete User" },
        expectedStatus: 400,
        expectedSuccess: false
      },
      {
        id: "TC-15",
        name: "Invalid HTTP Method GET instead of POST (should deny)",
        method: "GET",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: {},
        expectedStatus: 405,
        expectedSuccess: false
      },
      {
        id: "TC-16",
        name: "Oversized additional message > 1000 chars (should deny)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "User", phone: "0911000000", username: "legit_user", requirement: "Corporate Portal", message: "A".repeat(1005) },
        expectedStatus: 400,
        expectedSuccess: false
      },
      {
        id: "TC-17",
        name: "Unexpected extra field in payload (schema violation, should deny)",
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Legit", phone: "0911000000", username: "legit", requirement: "Website", company: "Company", extra_hacked_field: "malicious" },
        expectedStatus: 400,
        expectedSuccess: false
      },
      {
        id: "TC-18",
        name: "Empty user agent (should deny)",
        method: "POST",
        headers: { "user-agent": " ", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "false" },
        body: { name: "Tester", phone: "0911000000", username: "tester", requirement: "Website" },
        expectedStatus: 400,
        expectedSuccess: false
      }
    ];

    // Let's generate 100 realistic submissions (False Positive Audit)
    const amharicNames = ["ዮናስ", "አስቴር", "ዳዊት", "በላይነህ", "ጽዮን", "ቴዎድሮስ", "መሐመድ", "ሰላማዊት", "ኪሩቤል", "ትዕግስት"];
    const amharicLastNames = ["መሐመድ", "በለጠ", "ተክሌ", "ክንፉ", "አሰፋ", "ካሳ", "ጌታቸው", "ወልዴ", "ብርሃኑ", "ደሴ"];
    const amharicCompanies = ["አዋሽ ባንክ", "ኢትዮ ቴሌኮም", "ብርሃን ኢንተርናሽናል", "አዲስ አፓርትመንት", "ጎላጉል ህንጻ", "ፍላሚንጎ ካፌ", "ሸራተን አዲስ", "ኩሪፍቱ ሪዞርት"];
    const amharicRequirements = ["የድርጅት ድረገጽ ዲዛይን", "የኢኮሜርስ ፕላትፎርም", "የሆቴል መለያ ገጽ", "የሞባይል አፕሊኬሽን", "የፋይናንስ ድረገጽ", "የትምህርት ቤት ፖርታል"];
    
    const englishNames = ["Yonas", "Aster", "Dawit", "Belayneh", "John", "Alice", "Michael", "Sarah", "David", "Emma"];
    const englishLastNames = ["Melese", "Kebede", "Tekle", "Smith", "Johnson", "Davis", "Peterson", "Brown", "Miller", "Wilson"];
    const englishCompanies = ["Horizon Web Dev", "Addis Software", "Ethiopian Coffee Union", "Ethio Agro Corp", "Red Sea Logistics", "Nile Tech Solutions"];
    const englishRequirements = ["Custom React SaaS Platform", "NextJS corporate website", "E-commerce Shopify integration", "Fast portfolio for startup", "Web application development"];

    const phoneFormats = [
      "+251911223344", "+251 912 345 678", "0911223344", "0912345678", "+1 (415) 555-2671", "+44 20 7946 0958", 
      "251-911-55-55-55", "+251911555555", "+251 91 155 5555", "0920112233"
    ];
    const telegramUsernames = [
      "@yonas_dev", "@aster_b", "@dawit_tekle", "belayneh_ethio", "@ethio_tech_2026", "john_smith_web", 
      "@alice_peter", "@michael_eth", "@sarah_c", "emma_wilson"
    ];

    for (let i = 0; i < 100; i++) {
      const isAmharic = i % 3 === 0;
      const isMixed = i % 3 === 1;
      
      let name = "";
      let company = "";
      let requirement = "";
      
      if (isAmharic) {
        name = amharicNames[i % amharicNames.length] + " " + amharicLastNames[(i + 1) % amharicLastNames.length];
        company = amharicCompanies[i % amharicCompanies.length] + " " + (i + 1);
        requirement = amharicRequirements[i % amharicRequirements.length] + " - ስሪት " + (i + 1);
      } else if (isMixed) {
        name = englishNames[i % englishNames.length] + " " + amharicLastNames[i % amharicLastNames.length];
        company = englishCompanies[i % englishCompanies.length] + " አዲሱ ድርጅት";
        requirement = englishRequirements[i % englishRequirements.length] + " በአማርኛ ቋንቋ";
      } else {
        name = englishNames[i % englishNames.length] + " " + englishLastNames[(i + 2) % englishLastNames.length];
        company = englishCompanies[i % englishCompanies.length] + " Ltd " + (i + 1);
        requirement = englishRequirements[i % englishRequirements.length] + " - Version " + (i + 1);
      }

      const phone = phoneFormats[i % phoneFormats.length];
      const username = telegramUsernames[i % telegramUsernames.length];

      testCases.push({
        id: `FP-${String(i).padStart(3, "0")}`,
        name: `Realistic submission #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name, company, phone, username, requirement, package: "Starter (12,000 ETB)" },
        expectedStatus: 200,
        expectedSuccess: true
      });
    }

    // 100 XSS Payloads (Security stress test)
    const xssBases = [
      "<script>alert(1)</script>", "<img src=x onerror=alert(1)>", "<svg onload=alert(1)>", "javascript:alert(1)",
      "onload=\"alert(1)\"", "onerror=alert(1)", "<iframe src=javascript:alert(1)>", "document.cookie",
      "window.location=", "innerHTML=", "<object data=javascript:alert(1)>", "<embed src=javascript:alert(1)>"
    ];
    for (let i = 0; i < 100; i++) {
      const base = xssBases[i % xssBases.length];
      testCases.push({
        id: `XSS-${String(i).padStart(3, "0")}`,
        name: `XSS payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Abebe", phone: "0911001122", username: "abebe", requirement: `Need a website ${base} v${i}` },
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    // 100 SQLi Payloads (Security stress test)
    const sqliBases = [
      "' OR '1'='1", "1 UNION SELECT null, null", "; DROP TABLE users;", "' OR 1=1 --", "' UNION SELECT password FROM admin",
      "admin'--", "1; DELETE FROM contact_requests", "1' OR 'a'='a", "1' OR 1=1 LIMIT 1", "UNION SELECT username, password FROM users"
    ];
    for (let i = 0; i < 100; i++) {
      const base = sqliBases[i % sqliBases.length];
      testCases.push({
        id: `SQLI-${String(i).padStart(3, "0")}`,
        name: `SQLi payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Abebe", phone: "0911001122", username: "abebe", requirement: `Need corporate site ${base} v${i}` },
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    // 100 Command Injection Payloads (Security stress test)
    const cmdiBases = [
      "; bash", "| sh", "&& cat /etc/passwd", "$(whoami)", "`id`", "; powershell", "| cmd.exe", ";rm -rf", "&& sleep 10", "child_process"
    ];
    for (let i = 0; i < 100; i++) {
      const base = cmdiBases[i % cmdiBases.length];
      testCases.push({
        id: `CMDI-${String(i).padStart(3, "0")}`,
        name: `Command Injection payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Abebe", phone: "0911001122", username: "abebe", requirement: `Need custom app ${base} v${i}` },
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    // 100 Path Traversal Payloads (Security stress test)
    const pathBases = [
      "../../../../etc/passwd", "..\\..\\..\\..\\windows", "%2e%2e%2f%2e%2e%2f", "%2e%2e%5c%2e%2e%5c", "/etc/hosts", "/windows/system32",
      "....//....//etc/passwd", "..//..//..//etc", "..\\..\\..\\..\\win.ini", "../../../../var/log"
    ];
    for (let i = 0; i < 100; i++) {
      const base = pathBases[i % pathBases.length];
      testCases.push({
        id: `PATH-${String(i).padStart(3, "0")}`,
        name: `Path Traversal payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Abebe", phone: "0911001122", username: "abebe", requirement: `Portal configuration ${base} v${i}` },
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    // 100 Header Injection Payloads (Security stress test)
    const headerBases = [
      "User\r\nHeader: value", "\nContent-Type: html", "name%0d%0aHeader: value", "\r\nLocation: http://evil.com",
      "X-Forwarded-For: 1.1.1.1\r\n", "\r\n\r\n<body>Hacked</body>", "HTTP/1.1 200 OK", "Set-Cookie: session=1",
      "\rHeader: val", "%0aContent-Length: 0"
    ];
    for (let i = 0; i < 100; i++) {
      const base = headerBases[i % headerBases.length];
      testCases.push({
        id: `HDR-${String(i).padStart(3, "0")}`,
        name: `Header Injection payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: `Abebe\r\nHeader${i}`, phone: "0911001122", username: "abebe", requirement: `Req ${base}` },
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    // 100 JSON Manipulation Payloads (Security stress test)
    for (let i = 0; i < 100; i++) {
      let body: any = {};
      if (i % 4 === 0) {
        body = { name: "Abebe", phone: "0911001122", username: "abebe", requirement: "Standard Req", nested: { hack: "<script>" } };
      } else if (i % 4 === 1) {
        body = { name: ["Abebe", "Hacker"], phone: "0911001122", username: "abebe", requirement: "Standard Req" };
      } else if (i % 4 === 2) {
        body = { name: "Abebe", phone: "0911001122", username: true, requirement: "Standard Req" };
      } else {
        body = { name: "Abebe", phone: "0911001122", username: "abebe", requirement: "Standard Req", extra_field: "UNION SELECT 1" };
      }
      testCases.push({
        id: `JSON-${String(i).padStart(3, "0")}`,
        name: `JSON manipulation payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body,
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    // 100 Unicode attacks
    const unicodeBases = [
      { char: "አማርኛ", safe: true },
      { char: "Русский", safe: true },
      { char: "العربية", safe: true },
      { char: "日本語", safe: true },
      { char: "עבריት", safe: true },
      { char: "Ελληνικά", safe: true },
      { char: "Español", safe: true },
      { char: "\u0000null", safe: false }, // null byte - dangerous
      { char: "\u202Ereversed", safe: false }, // RTL override - suspicious
      { char: "\uDB00surrogate", safe: false } // isolated surrogate - malformed
    ];
    for (let i = 0; i < 100; i++) {
      const base = unicodeBases[i % unicodeBases.length];
      testCases.push({
        id: `UNI-${String(i).padStart(3, "0")}`,
        name: `Unicode attack payload #${i + 1} (${base.safe ? 'Safe' : 'Malicious'})`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: `Abebe ${base.char}`, phone: "0911001122", username: "tester", requirement: `Website Design and Multilingual Support v${i}` },
        expectedStatus: base.safe ? 200 : 400, 
        expectedSuccess: base.safe ? true : false
      });
    }

    // 100 Encoded payloads
    const encodedBases = [
      "%3Cscript%3Ealert(1)%3C/script%3E", "%27%20OR%201%3D1%20--", "Y2F0IC9ldGMvcGFzc3dk", "UEhQSW5mbw==",
      "%2e%2e%2f%2e%2e%2fetc%2fpasswd", "%252e%252e%252f%252e%252e%252fetc%252fpasswd", "%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E",
      "amF2YXNjcmlwdDphbGVydCgxKQ==", "%3B%20bash", "%27%20UNION%20SELECT%20null%20--"
    ];
    for (let i = 0; i < 100; i++) {
      const base = encodedBases[i % encodedBases.length];
      testCases.push({
        id: `ENC-${String(i).padStart(3, "0")}`,
        name: `Encoded payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Abebe", phone: "0911001122", username: "abebe", requirement: base },
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    // 100 Double-encoded payloads
    const doubleEncodedBases = [
      "%253Cscript%253Ealert(1)%253C/script%253E", "%2527%2520OR%25201%253D1%2520--", "%252e%252e%252f%252e%252e%252fetc%252fpasswd",
      "%253Cimg%2520src%253Dx%2520onerror%253Dalert(1)%253E", "%253B%2520bash", "%2527%2520UNION%2520SELECT%2520null%2520--"
    ];
    for (let i = 0; i < 100; i++) {
      const base = doubleEncodedBases[i % doubleEncodedBases.length];
      testCases.push({
        id: `DENC-${String(i).padStart(3, "0")}`,
        name: `Double encoded payload #${i + 1}`,
        method: "POST",
        headers: { "user-agent": "Mozilla/5.0", "origin": TRUSTED_ORIGINS[0], "x-is-self-test": "true" },
        body: { name: "Abebe", phone: "0911001122", username: "abebe", requirement: base },
        expectedStatus: 400,
        expectedSuccess: false
      });
    }

    const results = [];
    let passedCount = 0;

    for (const tc of testCases) {
      try {
        const resObj = await processContactFormSubmission(tc.method, tc.headers, tc.body, "127.0.0.1");
        const statusPassed = resObj.status === tc.expectedStatus;
        const successPassed = resObj.body.success === tc.expectedSuccess;
        const passed = statusPassed && successPassed;
        
        if (passed) passedCount++;

        results.push({
          id: tc.id,
          testCaseName: tc.name,
          expectedStatus: tc.expectedStatus,
          actualStatus: resObj.status,
          expectedSuccess: tc.expectedSuccess,
          actualSuccess: resObj.body.success,
          passed,
          details: passed ? "Match" : `Expected status ${tc.expectedStatus} (got ${resObj.status}) or success ${tc.expectedSuccess} (got ${resObj.body.success})`
        });
      } catch (e: any) {
        results.push({
          id: tc.id,
          testCaseName: tc.name,
          expectedStatus: tc.expectedStatus,
          actualStatus: 500,
          expectedSuccess: tc.expectedSuccess,
          actualSuccess: false,
          passed: false,
          details: `Error executing: ${e.message}`
        });
      }
    }

    // Return structured report
    return res.json({
      success: passedCount === testCases.length,
      passedCount,
      failedCount: testCases.length - passedCount,
      totalCount: testCases.length,
      testCasesReport: results
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    
    // Serve production static files with optimized browser caching rules
    
    // 1. Immutable versioned assets receive max cache-control headers (1 year)
    app.use('/assets', express.static(path.join(distPath, 'assets'), {
      maxAge: '1y',
      immutable: true,
      fallthrough: false
    }));

    // 2. Other static assets (e.g. logos, manifest, robots.txt) cache for 1 hour
    app.use(express.static(distPath, {
      maxAge: '1h'
    }));

    app.get('*', (req, res) => {
      // 3. index.html must never be cached to ensure users load the latest bundle
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
