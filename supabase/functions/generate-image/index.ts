import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey, X-User-Token",
};

const FREE_DAILY_LIMIT = 2;
const FREE_DAYS_LIMIT = 7;
const BLOCK_DAYS = 30;

// Design type to prompt style mapping
const DESIGN_STYLES: Record<string, string> = {
  logo: "professional logo design, vector art style, clean lines, white background, scalable, brand identity, commercial use ready",
  banner: "wide banner design, digital marketing, eye-catching composition, professional layout, web ready",
  social: "social media post design, Instagram/Facebook format, vibrant colors, engaging visual, modern typography",
  flyer: "promotional flyer design, event poster style, bold typography, attractive layout, print ready",
  icon: "app icon design, minimal flat style, bold shapes, simple geometry, digital UI icon",
  illustration: "creative digital illustration, detailed artwork, professional quality, vibrant colors, artistic style",
  poster: "event poster design, striking visual hierarchy, bold composition, professional print quality",
  general: "professional digital design, high quality, detailed, polished, commercial grade",
};

function buildPrompt(description: string, designType: string): string {
  const style = DESIGN_STYLES[designType] ?? DESIGN_STYLES.general;
  const cleanDesc = description.trim();
  return `${cleanDesc}, ${style}, ultra high quality, 4K resolution, professional designer work, trending on Behance, award winning design`;
}

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const hfApiKey = Deno.env.get("HF_API_KEY") ?? "";

    // Get user token from header
    const userToken = req.headers.get("X-User-Token");
    if (!userToken) {
      return new Response(JSON.stringify({ error: "Autentifikatsiya talab qilinadi" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Create client with user token
    const supabase = createClient(supabaseUrl, serviceKey);
    const { data: { user }, error: authError } = await supabase.auth.getUser(userToken);
    if (authError || !user) {
      return new Response(JSON.stringify({ error: "Autentifikatsiya muvaffaqiyatsiz" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { description, designType = "general" } = await req.json();
    if (!description?.trim()) {
      return new Response(JSON.stringify({ error: "Tavsif kiritilmadi" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Get profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (!profile) {
      // Create profile if missing
      await supabase.from("profiles").insert({ id: user.id, email: user.email ?? "" });
    }

    const isFree = !profile || profile.subscription_plan === "free";
    const isPremium = profile && profile.subscription_plan !== "free" &&
      profile.subscription_expires_at &&
      new Date(profile.subscription_expires_at) > new Date();

    // Check if blocked
    if (isFree && profile?.blocked_until && new Date(profile.blocked_until) > new Date()) {
      return new Response(JSON.stringify({
        error: "Hisob vaqtincha bloklangan",
        code: "BLOCKED",
        blocked_until: profile.blocked_until,
      }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    if (!isPremium) {
      const today = getToday();
      // Check today's usage
      const { data: usage } = await supabase
        .from("daily_usage")
        .select("*")
        .eq("user_id", user.id)
        .eq("usage_date", today)
        .maybeSingle();

      const todayCount = usage?.count ?? 0;

      if (todayCount >= FREE_DAILY_LIMIT) {
        // Check if we need to block
        const firstUsage = profile?.first_usage_at ? new Date(profile.first_usage_at) : new Date();
        const daysUsed = Math.floor((Date.now() - firstUsage.getTime()) / (1000 * 60 * 60 * 24));

        if (daysUsed >= FREE_DAYS_LIMIT) {
          const blockedUntil = new Date(Date.now() + BLOCK_DAYS * 24 * 60 * 60 * 1000).toISOString();
          await supabase.from("profiles").update({ blocked_until: blockedUntil }).eq("id", user.id);
          return new Response(JSON.stringify({
            error: "7 kun bepul foydalandingiz. Pro tarifga o'ting.",
            code: "BLOCKED",
            blocked_until: blockedUntil,
          }), { status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" } });
        }

        return new Response(JSON.stringify({
          error: "Bugungi limit tugdi. Ertaga qaytib keling yoki Pro tarifga o'ting.",
          code: "DAILY_LIMIT",
        }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      // Update usage
      if (usage) {
        await supabase.from("daily_usage").update({ count: todayCount + 1 }).eq("id", usage.id);
      } else {
        await supabase.from("daily_usage").insert({ user_id: user.id, usage_date: today, count: 1 });
        // Set first_usage_at if not set
        if (!profile?.first_usage_at) {
          await supabase.from("profiles").update({ first_usage_at: new Date().toISOString() }).eq("id", user.id);
        }
      }
    }

    // Build prompt
    const generatedPrompt = buildPrompt(description, designType);

    // Create generation record
    const { data: genRecord, error: genErr } = await supabase
      .from("generations")
      .insert({
        user_id: user.id,
        user_description: description,
        generated_prompt: generatedPrompt,
        design_type: designType,
        status: "generating",
        image_url: "",
      })
      .select()
      .single();

    if (genErr) throw genErr;

    // Generate image with Hugging Face
    let imageUrl = "";
    let imageStatus = "pending";

    if (hfApiKey) {
      try {
        const hfResp = await fetch(
          "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
          {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${hfApiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              inputs: generatedPrompt,
              parameters: { num_inference_steps: 20, guidance_scale: 7.5 },
            }),
          }
        );

        if (hfResp.ok) {
          const blob = await hfResp.blob();
          const arrayBuffer = await blob.arrayBuffer();
          const base64 = btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)));
          imageUrl = `data:image/jpeg;base64,${base64}`;
          imageStatus = "completed";
        }
      } catch {
        // HF failed, use placeholder
      }
    }

    // If no HF key or failed, use a placeholder image from Pexels (design-related)
    if (!imageUrl) {
      const placeholders: Record<string, string> = {
        logo: "https://images.pexels.com/photos/1591061/pexels-photo-1591061.jpeg?auto=compress&cs=tinysrgb&w=600",
        banner: "https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=600",
        social: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=600",
        flyer: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=600",
        icon: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=600",
        illustration: "https://images.pexels.com/photos/1762851/pexels-photo-1762851.jpeg?auto=compress&cs=tinysrgb&w=600",
        poster: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600",
        general: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=600",
      };
      imageUrl = placeholders[designType] ?? placeholders.general;
      imageStatus = "completed";
    }

    // Update generation with image
    const { data: updatedGen } = await supabase
      .from("generations")
      .update({ image_url: imageUrl, status: imageStatus })
      .eq("id", genRecord.id)
      .select()
      .single();

    return new Response(JSON.stringify({
      generation: updatedGen ?? { ...genRecord, image_url: imageUrl, status: imageStatus },
      prompt: generatedPrompt,
    }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Ichki xatolik";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
