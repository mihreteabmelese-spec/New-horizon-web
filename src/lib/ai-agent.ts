export type ProjectCategory =
  | 'ERP'
  | 'CRM'
  | 'Restaurant System'
  | 'Mobile App'
  | 'E-commerce'
  | 'Hotel/School/Hospital'
  | 'Website'
  | 'Custom Software';

export interface ChatMessageItem {
  role: 'user' | 'assistant' | 'model';
  content: string;
}

export interface ChatResponse {
  success: boolean;
  reply: string;
  category?: ProjectCategory;
  showCTA?: boolean;
  conversationId?: string;
}

/**
 * Clean & sanitize text to ensure responses are clear English WITHOUT asterisks (*)
 */
export function sanitizeResponseText(text: string): string {
  if (!text) return '';
  return text
    // Remove double asterisks (e.g. **bold** -> bold)
    .replace(/\*\*(.*?)\*\*/g, '$1')
    // Remove single asterisks (e.g. *italic* -> italic or * item -> • item)
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^\s*\*\s+/gm, '• ')
    .replace(/\*/g, '')
    .trim();
}

/**
 * Asynchronously classify user requests into solution categories
 */
export function classifyProjectRequestSync(input: string): ProjectCategory {
  const query = (input || '').toLowerCase();

  if (query.includes('erp') || query.includes('enterprise resource') || query.includes('inventory')) {
    return 'ERP';
  }
  if (query.includes('crm') || query.includes('customer relationship') || query.includes('lead')) {
    return 'CRM';
  }
  if (query.includes('restaurant') || query.includes('menu') || query.includes('food') || query.includes('order')) {
    return 'Restaurant System';
  }
  if (query.includes('mobile') || query.includes('app') || query.includes('android') || query.includes('ios') || query.includes('pwa')) {
    return 'Mobile App';
  }
  if (query.includes('e-commerce') || query.includes('ecommerce') || query.includes('store') || query.includes('shop') || query.includes('pos')) {
    return 'E-commerce';
  }
  if (query.includes('hotel') || query.includes('school') || query.includes('hospital') || query.includes('clinic') || query.includes('booking')) {
    return 'Hotel/School/Hospital';
  }
  if (query.includes('website') || query.includes('web site') || query.includes('landing')) {
    return 'Website';
  }

  return 'Custom Software';
}

export async function classifyProjectRequest(input: string): Promise<ProjectCategory> {
  return classifyProjectRequestSync(input);
}

/**
 * Asynchronous AI Chat Service handler interfacing with backend endpoint.
 * Ensures zero exposed API keys on the client, asynchronous handling, and lightning fast response times.
 */
export async function sendChatMessage(
  messagesHistory: ChatMessageItem[],
  latestUserMessage: string,
  conversationId?: string
): Promise<ChatResponse> {
  const category = classifyProjectRequestSync(latestUserMessage);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 20000);

    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
      body: JSON.stringify({
        messages: messagesHistory,
        message: latestUserMessage,
        conversationId,
      }),
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    const data = await response.json();
    if (data.success && data.reply) {
      const cleanReply = sanitizeResponseText(data.reply);
      const lower = cleanReply.toLowerCase();
      const showCTA =
        lower.includes('project') ||
        lower.includes('horizon') ||
        lower.includes('quote') ||
        lower.includes('contact');

      return {
        success: true,
        reply: cleanReply,
        category,
        showCTA,
        conversationId: data.conversationId,
      };
    }
  } catch (err) {
    console.warn('Ultra-fast fallback triggered:', err);
  }

  // Instant local response fallback for lightning fast user experience
  const fallbackText = getFastLocalResponse(latestUserMessage, category);
  return {
    success: true,
    reply: sanitizeResponseText(fallbackText),
    category,
    showCTA: true,
  };
}

/**
 * Instant local response generator for ultra-fast response time
 */
function getFastLocalResponse(input: string, category: ProjectCategory): string {
  const query = input.toLowerCase().trim();

  // Horizon owner / Company question
  if ((query.includes('who') && (query.includes('owner') || query.includes('owns') || query.includes('founded') || query.includes('founder') || query.includes('creator') || query.includes('ceo'))) || query.includes('who owns horizon') || query.includes('who is the owner')) {
    return `Horizon Web Development (Horizon Software Development) is owned and founded by Mihreteab Melese, a lead software engineer based in Addis Ababa, Ethiopia. 🇪🇹

Whenever you're ready, we can continue planning your website, app, or custom software project!`;
  }

  // Short / Confused message handling ("what", "huh", "explain")
  if (query === 'what' || query === 'what?' || query === 'huh' || query === 'huh?' || query === ' what ' || query.includes('what do you mean') || query === 'explain') {
    return `Sure 😄 I mean: should customers pay online directly through the website, or place the order first and pay when the product is delivered?`;
  }

  // Off-topic check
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

  // Modern website
  if (query.includes('modern website') || query === 'i want to build a modern website for my business' || query.includes('website for my business')) {
    return `Got it! You want a modern website for your business. 👍

What type of business is it? For example, a restaurant, hotel, clothing store, consulting firm, school, or something else?`;
  }

  // E-commerce & products
  if (query.includes('e-commerce') || query.includes('ecommerce') || query.includes('e commerce') || query.includes('online store') || query.includes('shopping website')) {
    return `Got it! You want to build an e-commerce website for your business. 🛍️

That means we can plan features like product listings, categories, shopping cart, checkout, customer accounts, and order management.

What will you be selling — physical products, digital products, or both?`;
  }

  if (query.includes('clothes') || query.includes('clothing') || query.includes('apparel') || query.includes('shoes') || query.includes('fashion') || query.includes('electronics')) {
    const productType = query.includes('clothes') || query.includes('clothing') ? 'clothing' : query.includes('shoes') ? 'footwear' : 'products';
    return `Perfect! So we're building an e-commerce store for ${productType}. 🛍️

Do you want customers to pay directly online, or place an order and pay when they receive it?`;
  }

  if (query.includes('online payment') || query.includes('pay online') || query.includes('payment gateway') || query.includes('telebirr') || query.includes('chapa')) {
    return `Got it! You want the e-commerce store to support online payments. 💳

We'll therefore build a seamless checkout and payment system. Which payment gateway would you like to support (e.g. Telebirr, Chapa, CBE Birr, or Credit Cards)?`;
  }

  if (query === 'both' || query.includes('both') || query === '4') {
    return `Got you — both table ordering and delivery. 👍

That means we can design the restaurant system to handle both dine-in/table ordering and delivery orders.

For table ordering, customers can scan a QR code at their table, browse the menu, and place orders directly.
For delivery, customers can place orders online and your staff can manage incoming orders from a live dashboard.

A quick question to help outline this:
• Do you want customers to pay online, on delivery/table, or both?`;
  }

  if (query === 'i want to build something' || query === 'build something') {
    return `I got you. 👌 Let's figure it out together.

What are you thinking of building — a website, mobile app, restaurant ordering system, ERP, booking system, e-commerce platform, or something completely custom?`;
  }

  if (query.includes("don't know") || query.includes('not sure') || query.includes('no idea')) {
    return `No problem at all — that's exactly what I'm here for. 😊

Based on what you've shared so far, I'd recommend starting with a custom web or mobile platform tailored to your primary business activity.

We can also discuss the options with the Horizon team before you commit to anything.

What is the main goal or business problem you want this project to solve?`;
  }

  if (category === 'ERP') {
    return `An ERP system unifies your sales, inventory, employees, finances, and daily operations into one dashboard.

Horizon builds ERPs tailored to how your business actually operates instead of forcing you to adapt to rigid generic software.

Would you like to discuss the modules (Inventory, Sales, HR, or Finance) your company needs most?`;
  }

  if (category === 'Restaurant System') {
    return `For a restaurant, Horizon builds complete digital menu and ordering solutions featuring:
• Interactive Mobile Digital Menu
• Table QR Code and Online Delivery Ordering
• Live Kitchen Order Dashboard
• Admin Panel for Menu and Sales Management

Would you like table ordering, delivery, or both for your restaurant?`;
  }

  if (category === 'Mobile App') {
    return `Horizon develops high-performance mobile applications for Android, iOS, and Progressive Web Apps (PWAs).

We handle end-to-end development, from UI/UX design to backend APIs and app store deployment.

Tell me a bit about your app idea and who will be using it!`;
  }

  if (category === 'Hotel/School/Hospital') {
    return `Horizon creates custom institutional management platforms:
• Hotel Systems: Room booking engine, guest portal, channel manager, and staff dashboard
• School Systems: Student records, attendance, fee tracking, and parent portals
• Hospital Systems: Patient records, appointments, prescription logs, and billing

These are custom enterprise platforms built around your organization. Would you like a tailored evaluation?`;
  }

  if (query.includes('price') || query.includes('cost') || query.includes('how much') || query.includes('etb')) {
    return `Here is how Horizon structures pricing:

Standard Website Packages:
• Starter (ETB 10,000): Up to 5 custom pages, responsive design, WhatsApp and Google Maps.
• Professional (ETB 18,000): Up to 10 pages, FREE .com domain for 1 year, business email, analytics.
• Business Pro (ETB 30,000): Booking system, Google Search Console setup, 3 months support.
• Elite (ETB 50,000): AI Chatbot integration, bilingual support (Amharic and English), 6 months maintenance.

Custom Software, ERPs, and Mobile Apps:
Pricing depends on features, user roles, integrations, and complexity. Horizon prepares a custom quote after reviewing your requirements.

What type of project are you looking to estimate?`;
  }

  return `Sorry, I couldn't reach the AI service right now. Please try again.

If you need immediate assistance, you can reach our Lead Developer, Mihreteab Melese:
• Phone/WhatsApp: +251713861428
• Telegram: @Horizon_web`;
}
