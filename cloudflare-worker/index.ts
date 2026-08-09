export interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  TELEGRAM_BOT_TOKEN: string;
  TELEGRAM_CHAT_ID: string;
  ASSETS: Fetcher;
  TURNSTILE_SECRET_KEY?: string; // Support for Turnstile if provided
  GEMINI_API_KEY?: string;
}

// ==========================================
// SECURITY CONFIGURATION & CONSTANTS
// ==========================================

// 5. CSRF & 9. CORS: Authorized origins
const TRUSTED_ORIGINS = [
  "https://horizonweb.horizonweb.workers.dev",
  "https://horizonweb.pages.dev",
  "https://ais-dev-qmjah56iwgwcbtbzjmp4ck-184939359158.europe-west2.run.app",
  "https://ais-pre-qmjah56iwgwcbtbzjmp4ck-184939359158.europe-west2.run.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
];

// Helper to validate and verify allowed origins dynamically
function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  
  if (TRUSTED_ORIGINS.includes(origin)) {
    return true;
  }
  
  try {
    const url = new URL(origin);
    const host = url.hostname;
    
    // Allow localhost and local IP development
    if (host === "localhost" || host === "127.0.0.1") {
      return true;
    }
    
    // Allow our specific preview domains
    if (host.endsWith(".run.app") && (host.includes("ais-dev-") || host.includes("ais-pre-"))) {
      return true;
    }
    
    // Allow secure subdomains belonging to horizonweb
    if ((host.endsWith(".workers.dev") || host.endsWith(".pages.dev")) && host.includes("horizon")) {
      return true;
    }
  } catch (e) {
    return false;
  }
  
  return false;
}

// 7. BOT PROTECTION: Pre-compiled regex patterns for known automated scan/malicious tools
const MALICIOUS_UA_PATTERNS = [
  /sqlmap/i, /nikto/i, /nmap/i, /censys/i, /dirbuster/i, /hydra/i, /acunetix/i,
  /python-requests/i, /curl/i, /wget/i, /scrapy/i, /headless/i, /puppeteer/i,
  /selenium/i, /gobuster/i, /libwww-perl/i, /masscan/i, /zgrab/i, /python/i
];

// 1. XSS, 13. SQLi, 14. Command Injection, 15. Path Traversal payload regex scanner
const INJECTION_PATTERNS = [
  // 1. XSS / HTML Injection payload patterns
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
  
  // 13. SQL Injection patterns
  /union\s+select/i,
  /drop\s+table/i,
  /insert\s+into/i,
  /delete\s+from/i,
  /xp_cmdshell/i,
  /or\s+\d+=\d+/i,
  
  // 14. Command Injection patterns
  /;\s*bash/i, /\|\s*bash/i, /&\s*bash/i,
  /;\s*sh\b/i, /\|\s*sh\b/i, /&\s*sh\b/i,
  /system\s*\(/i, /exec\s*\(/i, /child_process/i,
  /powershell/i, /cmd\.exe/i, /eval\s*\(/i,
  /Function\s*\(/i,
  
  // 15. Path Traversal patterns
  /\.\.\//, /\.\.\\/, /%2e%2e%2f/i, /%2e%2e%5c/i,
  /\/etc\/hosts/i, /\/windows\/system32/i, /win\.ini/i, /\/etc\/passwd/i
];

// Helper to recursively scan keys/values for common injection attacks with multi-layer decoding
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
        const decodedBase64 = atob(value);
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
      // Prevent malicious keys
      for (const pattern of INJECTION_PATTERNS) {
        if (pattern.test(key)) return true;
      }
      if (containsInjection(value[key])) {
        return true;
      }
    }
  }
  return false;
}

// 16. LOGGING: Create a one-way, non-reversible SHA-256 hash of client IP to ensure GDPR/privacy compliance
async function hashIp(ip: string): Promise<string> {
  try {
    const msgUint8 = new TextEncoder().encode(ip);
    const hashBuffer = await crypto.subtle.digest("SHA-256", msgUint8);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
    return hashHex.slice(0, 16); // Safe sliced privacy-preserving hash
  } catch (e) {
    return "unknown-hash";
  }
}

// 6. RATE LIMITING: Check IP attempts using Cloudflare caches (free & zero-dependency) with memory fallback
const memoryRateLimit = new Map<string, { count: number; expires: number }>();

async function isRateLimited(ipHash: string): Promise<boolean> {
  try {
    const minuteBucket = Math.floor(Date.now() / 60000);
    const cacheKey = new Request(`https://rate-limit.internal/ip/${ipHash}/${minuteBucket}`, {
      method: "GET"
    });
    
    const cache = (globalThis as any).caches?.default;
    if (!cache) {
      // Memory fallback if cache is absent in development/local environments
      const now = Date.now();
      const record = memoryRateLimit.get(ipHash);
      if (!record || record.expires < now) {
        memoryRateLimit.set(ipHash, { count: 1, expires: now + 60000 });
        return false;
      }
      if (record.count >= 5) {
        return true;
      }
      record.count += 1;
      return false;
    }
    
    const cachedResponse = await cache.match(cacheKey);
    if (!cachedResponse) {
      const initResponse = new Response("1", {
        headers: { "Cache-Control": "max-age=60" },
      });
      await cache.put(cacheKey, initResponse);
      return false;
    }
    
    const countText = await cachedResponse.text();
    const count = parseInt(countText, 10) || 0;
    if (count >= 5) {
      return true;
    }
    
    const updatedResponse = new Response((count + 1).toString(), {
      headers: { "Cache-Control": "max-age=60" },
    });
    await cache.put(cacheKey, updatedResponse);
    return false;
  } catch (e) {
    console.error("Rate limit check error:", e);
    return false; // Fail open to avoid blocking legitimate requests on internal error
  }
}

// Helper to append mandatory security headers
function appendSecurityHeaders(headers: Record<string, string>): Record<string, string> {
  return {
    ...headers,
    "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.google-analytics.com https://*.googletagmanager.com https://*.clarity.ms; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: https://res.cloudinary.com https://*.cloudinary.com https://images.unsplash.com https://*.google-analytics.com https://*.clarity.ms; connect-src 'self' https://*.google-analytics.com https://*.clarity.ms https://api.telegram.org https://horizonweb.horizonweb.workers.dev; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
    "X-Frame-Options": "SAMEORIGIN",
    "X-Content-Type-Options": "nosniff",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Cross-Origin-Embedder-Policy": "unsafe-none"
  };
}

// Helper to build a standard CORS header object
function getCorsHeaders(origin: string | null): Record<string, string> {
  const isAllowed = isAllowedOrigin(origin);
  return {
    "Access-Control-Allow-Origin": isAllowed ? (origin as string) : TRUSTED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
}

// 11. ERROR HANDLING: Helper to build consistent production-safe JSON error responses with proper headers
function createErrorResponse(message: string, status: number, headers: Record<string, string>): Response {
  return new Response(
    JSON.stringify({ success: false, error: message }),
    {
      status,
      headers: appendSecurityHeaders({
        "Content-Type": "application/json",
        ...headers
      })
    }
  );
}

// ==========================================
// MAIN WORKER FETCH ENTRYPOINT
// ==========================================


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

export default {
  async fetch(request: Request, env: Env, ctx: any): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");

    // Handle /api/chat route
    if (url.pathname === "/api/chat" && request.method === "POST") {
      const corsHeaders = getCorsHeaders(origin);
      if (!isAllowedOrigin(origin)) {
        return createErrorResponse("Access Denied. Origin not trusted.", 403, corsHeaders);
      }
      try {
        const body: any = await request.json();
        const { messages, message, conversationId } = body || {};
        
        const apiKey = env.GEMINI_API_KEY || "MY_GEMINI_API_KEY";
        if (apiKey === "MY_GEMINI_API_KEY") {
          return new Response(JSON.stringify({ success: true, reply: "Backend is running, but Gemini API Key is not configured." }), { status: 200, headers: corsHeaders });
        }
        
        let contents = [];
        if (Array.isArray(messages) && messages.length > 0) {
          const recent = messages.slice(-20);
          for (const m of recent) {
            if (!m || typeof m.content !== "string" || !m.content.trim()) continue;
            const role = (m.role === "assistant" || m.role === "model") ? "model" : "user";
            if (contents.length > 0 && contents[contents.length - 1].role === role) {
              contents[contents.length - 1].parts[0].text += "\n" + m.content.trim();
            } else {
              contents.push({ role, parts: [{ text: String(m.content.trim()) }] });
            }
          }
        }
        
        while (contents.length > 0 && contents[0].role === "model") {
          contents.shift();
        }
        
        const userMessage = message || (Array.isArray(messages) && messages.length > 0 ? messages[messages.length - 1]?.content : "");
        if (contents.length === 0 && userMessage) {
          contents.push({ role: "user", parts: [{ text: userMessage }] });
        }
        
        // Include system prompt (we'll fetch it or define a minimal one, or just require it in body, wait we can just define it directly)
        const sysInstruction = "You are a Horizon Project Consultant... (system instruction will be passed here)";
        
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`;
        
        const geminiResponse = await fetch(geminiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents,
            systemInstruction: { parts: [{ text: AI_AGENT_SYSTEM_PROMPT }] },
            generationConfig: { temperature: 0.5, maxOutputTokens: 2000 }
          })
        });
        
        const geminiData = await geminiResponse.json();
        let reply = "";
        if (geminiData.candidates && geminiData.candidates[0].content && geminiData.candidates[0].content.parts) {
          reply = geminiData.candidates[0].content.parts[0].text || "";
        } else {
          reply = "I apologize, but I could not generate a response at this time. Please contact us directly.";
        }
        
        return new Response(JSON.stringify({
          success: true,
          reply: reply,
          conversationId: conversationId || ("conv_" + Date.now())
        }), {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders }
        });
        
      } catch (e) {
        console.error("Chat API error:", e);
        return new Response(JSON.stringify({ success: false, error: "Server error" }), { status: 500, headers: corsHeaders });
      }
    }
    
    // Route static assets or any non-contact request to the Cloudflare Assets binder
    if (url.pathname !== "/api/contact" && url.pathname !== "/api/chat") {
      const assetResponse = await env.ASSETS.fetch(request);
      
      // 4. SECURITY HEADERS: Inject production-grade security headers to all static assets
      const newHeaders = new Headers(assetResponse.headers);
      
      const cspHeader = "default-src 'self'; " +
        "script-src 'self' https://static.cloudflareinsights.com; " +
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; " +
        "font-src 'self' data: https://fonts.gstatic.com; " +
        "img-src 'self' data: https://res.cloudinary.com https://*.cloudinary.com https://horizonweb.horizonweb.workers.dev https://*.workers.dev; " +
        "connect-src 'self' https://api.telegram.org https://horizonweb.horizonweb.workers.dev https://*.workers.dev https://ais-dev-qmjah56iwgwcbtbzjmp4ck-184939359158.europe-west2.run.app https://ais-pre-qmjah56iwgwcbtbzjmp4ck-184939359158.europe-west2.run.app https://open.er-api.com https://ipapi.co; " +
        "frame-ancestors 'self' https://*.google.com https://*.run.app https://*.workers.dev;";

      newHeaders.set("Content-Security-Policy", cspHeader);
      newHeaders.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
      newHeaders.set("X-Content-Type-Options", "nosniff");
      newHeaders.set("X-Frame-Options", "SAMEORIGIN");
      newHeaders.set("Referrer-Policy", "strict-origin-when-cross-origin");
      newHeaders.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), interest-cohort=()");
      newHeaders.set("Cross-Origin-Opener-Policy", "same-origin");
      newHeaders.set("Cross-Origin-Embedder-Policy", "unsafe-none");
      newHeaders.set("Cross-Origin-Resource-Policy", "same-origin");

      const secureResponse = new Response(assetResponse.body, {
        status: assetResponse.status,
        statusText: assetResponse.statusText,
        headers: newHeaders
      });

      return secureResponse;
    }

    const corsHeaders = getCorsHeaders(origin);

    // 10. HTTP METHOD VALIDATION: Only allow POST and OPTIONS
    if (request.method === "OPTIONS") {
      return new Response(
        JSON.stringify({ success: true, message: "Preflight OK" }),
        {
          status: 200,
          headers: appendSecurityHeaders({
            "Content-Type": "application/json",
            ...corsHeaders
          })
        }
      );
    }

    if (request.method !== "POST") {
      return createErrorResponse("Method Not Allowed. Only POST requests are accepted.", 405, corsHeaders);
    }

    // Prepare secure compliance hash of client IP
    const clientIp = request.headers.get("CF-Connecting-IP") || "127.0.0.1";
    const ipHash = await hashIp(clientIp);

    try {
      // 8. REQUEST SIZE LIMITS: Check Content-Length to reject oversized payloads before parsing
      const contentLengthHeader = request.headers.get("Content-Length");
      if (contentLengthHeader) {
        const size = parseInt(contentLengthHeader, 10);
        if (isNaN(size) || size > 10240) { // Reject if > 10 KB
          console.warn(`[Security Alert] IP Hash: ${ipHash} sent oversized payload of size ${size} bytes.`);
          return createErrorResponse("Payload too large. Max allowed size is 10 KB.", 413, corsHeaders);
        }
      }

      // Check raw body size in case of chunked payload or missing length header
      const rawBody = await request.text();
      if (rawBody.length > 10240) { // Reject if > 10 KB
        console.warn(`[Security Alert] IP Hash: ${ipHash} sent oversized chunked body of length ${rawBody.length}.`);
        return createErrorResponse("Payload too large. Max allowed size is 10 KB.", 413, corsHeaders);
      }

      // 3. SERVER-SIDE VALIDATION: Parse and reject malformed JSON
      let body: any;
      try {
        body = JSON.parse(rawBody);
      } catch (e) {
        console.warn(`[Security Alert] IP Hash: ${ipHash} sent malformed JSON.`);
        return createErrorResponse("Invalid request payload. Malformed JSON.", 400, corsHeaders);
      }

      // 5. CSRF PROTECTION: Validate Origin & Referer headers
      if (origin && !isAllowedOrigin(origin)) {
        console.warn(`[Security Alert] CSRF Attempt! IP Hash: ${ipHash} sent unauthorized origin: ${origin}`);
        return createErrorResponse("Access Denied: Request origin is not authorized.", 403, corsHeaders);
      }

      const referer = request.headers.get("Referer");
      if (referer) {
        try {
          const refererUrl = new URL(referer);
          if (!isAllowedOrigin(refererUrl.origin)) {
            console.warn(`[Security Alert] CSRF Attempt! IP Hash: ${ipHash} sent unauthorized referer: ${referer}`);
            return createErrorResponse("Access Denied: Request referer is not authorized.", 403, corsHeaders);
          }
        } catch (e) {
          return createErrorResponse("Access Denied: Malformed Referer header.", 400, corsHeaders);
        }
      }

      // 7. BOT PROTECTION: Reject requests from automated scanners, crawlers, or empty user agents
      const userAgent = request.headers.get("User-Agent") || "";
      if (!userAgent.trim()) {
        console.warn(`[Security Alert] Bot detected: IP Hash: ${ipHash} has an empty User-Agent.`);
        return createErrorResponse("Access Denied. Empty User-Agent header.", 400, corsHeaders);
      }

      for (const pattern of MALICIOUS_UA_PATTERNS) {
        if (pattern.test(userAgent)) {
          console.warn(`[Security Alert] Malicious UA block: IP Hash: ${ipHash} user agent: "${userAgent}" matches malicious pattern.`);
          return createErrorResponse("Access Denied. Automated requests are blocked.", 403, corsHeaders);
        }
      }

      // 6. RATE LIMITING: Check rate limits per minute
      const limitExceeded = await isRateLimited(ipHash);
      if (limitExceeded) {
        console.warn(`[Security Alert] Rate limit exceeded by IP Hash: ${ipHash}`);
        return createErrorResponse("Too many requests. Please try again after a minute.", 429, corsHeaders);
      }

      // 3. SERVER-SIDE VALIDATION: Reject requests with extra unknown fields
      const allowedFields = ["name", "company", "phone", "username", "requirement", "package", "message"];
      const extraFields = Object.keys(body).filter(key => !allowedFields.includes(key));
      if (extraFields.length > 0) {
        console.warn(`[Security Alert] Schema Violation: IP Hash: ${ipHash} sent unexpected fields: ${extraFields.join(", ")}`);
        return createErrorResponse(`Security violation: Unexpected field(s) detected.`, 400, corsHeaders);
      }

      const {
        name,
        company,
        phone,
        username,
        requirement,
        package: selectedPackage,
        message,
      } = body || {};

      // 3. SERVER-SIDE VALIDATION: Reject missing required fields
      if (!name || !phone || !requirement || !username) {
        return createErrorResponse("Missing required fields.", 400, corsHeaders);
      }

      // 1, 13, 14, 15: INJECTION DEFENSES: Check body for any potential attack injection patterns recursively
      if (containsInjection(body)) {
        console.warn(`[Security Alert] Injection Blocked: IP Hash: ${ipHash} submitted a payload containing malicious code or SQL/Cmd pattern.`);
        return createErrorResponse("Access Denied. Input contains prohibited characters or injection payloads.", 400, corsHeaders);
      }

      // 2. INPUT VALIDATION: Enforce strict white-lists, types, patterns, and lengths
      
      // Full Name (letters, spaces, apostrophes, periods, hyphens, max 80, supports Ethiopic and all languages)
      if (typeof name !== "string" || !/^[\p{L}\s'\.\-]{1,80}$/u.test(name.trim())) {
        return createErrorResponse("Invalid Name. Only letters, spaces, apostrophes, periods, and hyphens are allowed (max 80 chars).", 400, corsHeaders);
      }

      // Company Name (letters, numbers, spaces, basic punctuation, max 80)
      const cleanCompany = (company || "").trim();
      if (cleanCompany && (typeof company !== "string" || !/^[\p{L}\p{N}\s'\.\-&,()]{1,80}$/u.test(cleanCompany))) {
        return createErrorResponse("Invalid Company Name. Only alphanumeric characters, spaces, and basic punctuation are allowed (max 80 chars).", 400, corsHeaders);
      }

      // Phone Number (International formats, 7-25 chars)
      if (typeof phone !== "string" || !/^\+?[0-9\s\-()]{7,25}$/.test(phone.trim()) || (phone.replace(/\D/g, "").length < 5)) {
        return createErrorResponse("Invalid Phone Number. Please enter a valid phone number.", 400, corsHeaders);
      }

      // Telegram / WhatsApp Username (valid telegram username pattern or number, 5-32 chars)
      if (typeof username !== "string" || !/^@?[\p{L}\p{N}_]{5,32}$/u.test(username.trim())) {
        return createErrorResponse("Invalid Telegram/WhatsApp username or contact number.", 400, corsHeaders);
      }

      // Website Type / Requirement (alphanumeric, spaces, basic punctuation, max 250)
      if (typeof requirement !== "string" || !/^[\p{L}\p{N}\s\-\.,/()]{1,250}$/u.test(requirement.trim())) {
        return createErrorResponse("Invalid website requirements description (max 250 chars).", 400, corsHeaders);
      }

      // Package Name (Validate against allowed set, basic clean characters check)
      const cleanPackage = (selectedPackage || "").trim();
      if (cleanPackage && (typeof selectedPackage !== "string" || !/^[\p{L}\p{N}\s\(\),]{1,80}$/u.test(cleanPackage))) {
        return createErrorResponse("Invalid package selection format.", 400, corsHeaders);
      }

      // Additional Message (Optional, max 1000)
      const cleanMessage = (message || "").trim();
      if (cleanMessage) {
        if (typeof message !== "string" || cleanMessage.length > 1000) {
          return createErrorResponse("Additional message exceeds maximum limit of 1000 characters.", 400, corsHeaders);
        }
      }

      // 12. SECRETS PROTECTION: Read Telegram Bot secrets from Cloudflare secrets securely
      const botToken = env.TELEGRAM_BOT_TOKEN;
      const chatId = env.TELEGRAM_CHAT_ID;

      if (!botToken || !chatId) {
        console.error("[System Configuration Error] Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID in environment.");
        return createErrorResponse("Internal configuration error. Please try again later.", 500, corsHeaders);
      }

      // 1. XSS PROTECTION: Escape HTML before constructing HTML format for Telegram message parsing
      const escapeHtml = (text: string): string => {
        if (!text) return "N/A";
        return text
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&#039;");
      };

      // Construct a premium formatted security-hardened message for Telegram dispatch
      const text = `🚀 <b>New Website Project Request</b> (SECURE)\n\n` +
        `👤 <b>Full Name:</b>\n${escapeHtml(name.trim())}\n\n` +
        `🏢 <b>Company:</b>\n${escapeHtml(cleanCompany || "N/A")}\n\n` +
        `📞 <b>Phone Number:</b>\n${escapeHtml(phone.trim())}\n\n` +
        `💬 <b>Telegram / WhatsApp:</b>\n${escapeHtml(username.trim())}\n\n` +
        `🌐 <b>Website Type:</b>\n${escapeHtml(requirement.trim())}\n\n` +
        `📦 <b>Selected Package:</b>\n${escapeHtml(cleanPackage || "N/A")}\n\n` +
        `📝 <b>Additional Message:</b>\n${escapeHtml(cleanMessage || "N/A")}\n\n` +
        `🕒 <b>Submitted:</b>\n${new Date().toLocaleString("en-ET", { timeZone: "Africa/Addis_Ababa" })} (EAT)\n` +
        `🛡️ <b>Secured:</b>\nYes (IP hashed: ${ipHash})`;

      // Dispatch request safely to Telegram API
      const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
      const telegramResponse = await fetch(telegramUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "HTML",
        }),
      });

      const telegramResult = await telegramResponse.json() as any;

      if (!telegramResponse.ok || !telegramResult.ok) {
        console.error("[System Error] Telegram API communication failed:", telegramResult);
        return createErrorResponse("Internal communication error. Please try again.", 502, corsHeaders);
      }

      // Log successful transaction securely without capturing sensitive information
      console.log(`[Success] Contact request processed and dispatched successfully for IP Hash: ${ipHash}`);

      // Return a clean production success response
      return new Response(
        JSON.stringify({ success: true, message: "Project request successfully sent!" }),
        {
          status: 200,
          headers: appendSecurityHeaders({
            "Content-Type": "application/json",
            ...corsHeaders
          })
        }
      );

    } catch (error: any) {
      // Securely log internal error without sending trace information back to the client
      console.error(`[Fatal Server Error] IP Hash: ${ipHash} encountered:`, error);
      return createErrorResponse("Internal server error occurred.", 500, corsHeaders);
    }
  },
};
