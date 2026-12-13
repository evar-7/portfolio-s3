export default {
  async fetch(request, env) {
    // CORS headers
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Método no permitido" }), {
        status: 405,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    try {
      // Rate limiting: check KV storage for IP-based rate limit
      const clientIP = request.headers.get("cf-connecting-ip") || "unknown";
      const rateLimitKey = `ratelimit:${clientIP}`;
      const rateLimitValue = await env.RATE_LIMIT_KV.get(rateLimitKey);
      
      let requestCount = 0;
      if (rateLimitValue) {
        requestCount = parseInt(rateLimitValue) + 1;
      } else {
        requestCount = 1;
      }

      // Limit to 5 requests per hour per IP
      if (requestCount > 5) {
        return new Response(JSON.stringify({ error: "Too many requests. Try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Set/update rate limit key with 1 hour expiration
      await env.RATE_LIMIT_KV.put(rateLimitKey, requestCount.toString(), { expirationTtl: 3600 });

      const { name, email, message, website } = await request.json();

      // Honeypot: if website field is filled, it's a bot
      if (website) {
        return new Response(JSON.stringify({ ok: true }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Validate required fields
      if (!name || !email || !message) {
        return new Response(JSON.stringify({ error: "Datos incompletos" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Email validation regex
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return new Response(JSON.stringify({ error: "Email inválido" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Sanitize inputs: remove suspicious characters
      const sanitize = (str) => {
        return str.replace(/[<>\"']/g, '').substring(0, 500);
      };

      const sanitizedName = sanitize(name);
      const sanitizedEmail = sanitize(email);
      const sanitizedMessage = sanitize(message);

      // Check for duplicate messages (simple deduplication)
      const messageHash = await crypto.subtle.digest(
        'SHA-256',
        new TextEncoder().encode(`${sanitizedEmail}:${sanitizedMessage}`)
      );
      const messageKey = `msg:${Array.from(new Uint8Array(messageHash)).map(b => b.toString(16).padStart(2, '0')).join('')}`;
      
      const existingMessage = await env.RATE_LIMIT_KV.get(messageKey);
      if (existingMessage) {
        return new Response(JSON.stringify({ error: "Mensaje duplicado detectado" }), {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Store message hash to prevent duplicates (10 minute TTL)
      await env.RATE_LIMIT_KV.put(messageKey, 'true', { expirationTtl: 600 });

      // Format message for Telegram
      const text = [
        "📩 Nuevo mensaje desde el portafolio",
        "",
        `Nombre: ${sanitizedName}`,
        `Correo: ${sanitizedEmail}`,
        `IP: ${clientIP}`,
        "",
        "Mensaje:",
        sanitizedMessage,
      ].join("\n");

      // Send to Telegram
      const telegramRes = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: env.TELEGRAM_CHAT_ID,
            text,
            disable_web_page_preview: true,
          }),
        }
      );

      if (!telegramRes.ok) {
        console.error("Telegram error:", await telegramRes.text());
        return new Response(JSON.stringify({ error: "Error enviando a Telegram" }), {
          status: 502,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ ok: true, message: "Mensaje enviado" }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    } catch (err) {
      console.error("Worker error:", err);
      return new Response(JSON.stringify({ error: "Error interno" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
  },
};
