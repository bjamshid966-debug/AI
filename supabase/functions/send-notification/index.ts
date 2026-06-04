import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { name, email, phone, message } = await req.json();

    const tgBotToken = Deno.env.get("TG_BOT_TOKEN") ?? "";
    const tgChatId = Deno.env.get("TG_CHAT_ID") ?? "";

    const text = `📬 Yangi xabar — DesignAI\n\n👤 Ism: ${name}\n📧 Email: ${email || "—"}\n📱 Telefon: ${phone || "—"}\n\n💬 Xabar:\n${message}`;

    // Send Telegram notification if configured
    if (tgBotToken && tgChatId) {
      await fetch(`https://api.telegram.org/bot${tgBotToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: tgChatId, text, parse_mode: "HTML" }),
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Xatolik";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
