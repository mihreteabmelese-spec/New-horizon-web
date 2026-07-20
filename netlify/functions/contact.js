/**
 * Netlify Serverless Function
 * Receives the contact form submission and sends it to Telegram.
 */

exports.handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: {
        Allow: "POST",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Method Not Allowed. Only POST requests are accepted.",
      }),
    };
  }

  try {
    // Parse request body
    const {
      name,
      company,
      phone,
      username,
      requirement,
      package: selectedPackage,
      message,
    } = JSON.parse(event.body || "{}");

    // Validate required fields
    if (!name || !phone || !requirement) {
      return {
        statusCode: 400,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "Please fill in all required fields.",
        }),
      };
    }

    // Read environment variables
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID");

      return {
        statusCode: 500,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "Server configuration error.",
        }),
      };
    }

    // Telegram message
    const getFullPackageName = (pkg) => {
      const packagesMap = {
        'Starter': 'Starter (10,000 ETB)',
        'Professional': 'Professional (18,000 ETB)',
        'Business Pro': 'Business Pro (30,000 ETB)',
        'Elite': 'Elite (50,000 ETB)',
        'Enterprise': 'Enterprise (Custom Quote)'
      };
      return packagesMap[pkg] || pkg;
    };

    const displayPackage = getFullPackageName(selectedPackage || "");

    const text = `
🚀 <b>New Website Project Request</b>

👤 <b>Full Name:</b>
${name}

🏢 <b>Company:</b>
${company || "N/A"}

📞 <b>Phone Number:</b>
${phone}

💬 <b>Telegram / WhatsApp:</b>
${username || "N/A"}

🌐 <b>Website Type:</b>
${requirement}

📦 <b>Selected Package:</b>
${displayPackage}

📝 <b>Additional Message:</b>
${message || "N/A"}

🕒 <b>Submitted:</b>
${new Date().toLocaleString("en-ET", {
  timeZone: "Africa/Addis_Ababa",
})}
`;

    // Send to Telegram
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
        }),
      }
    );

    const telegramResult = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramResult.ok) {
      console.error("Telegram Error:", telegramResult);

      return {
        statusCode: 500,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          error: "Failed to send message to Telegram.",
        }),
      };
    }

    // Success
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        success: true,
        message: "Message sent successfully!",
      }),
    };
  } catch (error) {
    console.error("Function Error:", error);

    return {
      statusCode: 500,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        error: "Internal Server Error.",
      }),
    };
  }
};