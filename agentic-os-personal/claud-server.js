// ============================================================
// UNIVERSAL AI GATEWAY — One key, all LLMs
// ============================================================
// Routes requests to ALL free LLM providers through a single
// OpenAI-compatible endpoint on http://127.0.0.1:8080/v1
//
// Supported providers (auto-routed by model prefix):
//   groq/      — Groq (Llama, Mixtral, Gemma)
//   grok/      — xAI Grok
//   openai/    — OpenAI (GPT-4o, GPT-4o-mini)
//   claude/    — Anthropic Claude
//   gemini/    — Google Gemini
//   deepseek/  — DeepSeek
//   together/  — Together AI
//   openrouter/— OpenRouter (any model)
//   local/     — Ollama / local models
//   huggingface/— Hugging Face Inference
//   cohere/    — Cohere
//   mistral/   — Mistral AI
//   perplexity/— Perplexity
//   fireworks/ — Fireworks AI
// ============================================================

const { createServer } = require("http");

const PORT = Number(process.env.PORT || 8080);
const UNIVERSAL_KEY = process.env.UNIVERSAL_KEY || process.env.UNIVERSAL_API_KEY || "";

// ---- Provider Registry --------------------------------------
const PROVIDERS = {
  groq: {
    endpoint: "https://api.groq.com/openai/v1/chat/completions",
    key: () => process.env.GROQ_API_KEY || UNIVERSAL_KEY,
    defaultModel: "llama-3.3-70b-versatile",
    models: ["llama-3.3-70b-versatile", "llama-3.1-8b-instant", "mixtral-8x7b-32768", "gemma2-9b-it", "deepseek-r1-distill-llama-70b"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  grok: {
    endpoint: "https://api.x.ai/v1/chat/completions",
    key: () => process.env.GROK_API_KEY || process.env.XAI_API_KEY || UNIVERSAL_KEY,
    defaultModel: "grok-2-latest",
    models: ["grok-2-latest", "grok-2-vision-latest", "grok-beta"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  openai: {
    endpoint: "https://api.openai.com/v1/chat/completions",
    key: () => process.env.OPENAI_API_KEY || UNIVERSAL_KEY,
    defaultModel: "gpt-4o-mini",
    models: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-3.5-turbo", "o1-mini", "o1-preview"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  claude: {
    endpoint: "https://api.anthropic.com/v1/messages",
    key: () => process.env.ANTHROPIC_API_KEY || process.env.CLAUDE_API_KEY || UNIVERSAL_KEY,
    defaultModel: "claude-3-5-sonnet-20241022",
    models: ["claude-3-5-sonnet-20241022", "claude-3-opus-20240229", "claude-3-haiku-20240307", "claude-3-sonnet-20240229"],
    headers: (key) => ({ "x-api-key": key, "anthropic-version": "2023-06-01", "Content-Type": "application/json" }),
    transformRequest: (body) => ({
      model: body.model,
      max_tokens: body.max_tokens || 1024,
      messages: body.messages.filter(m => m.role === "user" || m.role === "assistant"),
      system: body.messages.find(m => m.role === "system")?.content || undefined,
      temperature: body.temperature ?? 0.7,
    }),
    transformResponse: (data) => ({
      id: data.id || "claude-" + Date.now(),
      object: "chat.completion", created: Date.now(), model: data.model,
      choices: [{ index: 0, message: { role: "assistant", content: data.content?.[0]?.text || "" }, finish_reason: data.stop_reason || "stop" }],
      usage: { prompt_tokens: data.usage?.input_tokens || 0, completion_tokens: data.usage?.output_tokens || 0, total_tokens: (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0) },
    }),
  },
  gemini: {
    endpoint: (model) => `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    key: () => process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || UNIVERSAL_KEY,
    defaultModel: "gemini-2.0-flash",
    models: ["gemini-2.0-flash", "gemini-2.0-flash-lite", "gemini-1.5-pro", "gemini-1.5-flash", "gemini-pro"],
    headers: () => ({ "Content-Type": "application/json" }),
    transformRequest: (body) => {
      const contents = body.messages.map(m => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] }));
      const merged = [];
      for (const c of contents) {
        const last = merged[merged.length - 1];
        if (last && last.role === c.role) { last.parts.push(...c.parts); } else { merged.push(c); }
      }
      return { contents: merged, generationConfig: { temperature: body.temperature ?? 0.7, maxOutputTokens: body.max_tokens || 1024 } };
    },
    transformResponse: (data, model) => ({
      id: "gemini-" + Date.now(), object: "chat.completion", created: Date.now(), model,
      choices: [{ index: 0, message: { role: "assistant", content: data.candidates?.[0]?.content?.parts?.[0]?.text || "" }, finish_reason: data.candidates?.[0]?.finishReason || "stop" }],
      usage: { prompt_tokens: data.usageMetadata?.promptTokenCount || 0, completion_tokens: data.usageMetadata?.candidatesTokenCount || 0, total_tokens: data.usageMetadata?.totalTokenCount || 0 },
    }),
  },
  deepseek: {
    endpoint: "https://api.deepseek.com/v1/chat/completions",
    key: () => process.env.DEEPSEEK_API_KEY || UNIVERSAL_KEY,
    defaultModel: "deepseek-chat",
    models: ["deepseek-chat", "deepseek-coder", "deepseek-reasoner"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  together: {
    endpoint: "https://api.together.xyz/v1/chat/completions",
    key: () => process.env.TOGETHER_API_KEY || UNIVERSAL_KEY,
    defaultModel: "meta-llama/Llama-3.3-70B-Instruct-Turbo",
    models: ["meta-llama/Llama-3.3-70B-Instruct-Turbo", "mistralai/Mixtral-8x7B-Instruct-v0.1", "google/gemma-2-27b-it", "deepseek-ai/DeepSeek-R1"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  openrouter: {
    endpoint: "https://openrouter.ai/api/v1/chat/completions",
    key: () => process.env.OPENROUTER_API_KEY || UNIVERSAL_KEY,
    defaultModel: "openai/gpt-4o-mini",
    models: ["openai/gpt-4o", "anthropic/claude-3.5-sonnet", "google/gemini-2.0-flash-001", "meta-llama/llama-3.3-70b-instruct", "deepseek/deepseek-r1"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json", "HTTP-Referer": "http://localhost:8080", "X-Title": "Universal AI Gateway" }),
  },
  local: {
    endpoint: () => process.env.OLLAMA_HOST || "http://127.0.0.1:11434/v1/chat/completions",
    key: () => "ollama",
    defaultModel: "llama3.2",
    models: ["llama3.2", "llama3.1", "mistral", "gemma2", "phi3", "codellama", "deepseek-r1"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  huggingface: {
    endpoint: (model) => `https://api-inference.huggingface.co/models/${model}/v1/chat/completions`,
    key: () => process.env.HUGGINGFACE_API_KEY || process.env.HF_TOKEN || UNIVERSAL_KEY,
    defaultModel: "mistralai/Mistral-7B-Instruct-v0.3",
    models: ["mistralai/Mistral-7B-Instruct-v0.3", "meta-llama/Llama-3.1-8B-Instruct", "google/gemma-2-2b-it", "microsoft/Phi-3-mini-4k-instruct"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  cohere: {
    endpoint: "https://api.cohere.com/v2/chat",
    key: () => process.env.COHERE_API_KEY || UNIVERSAL_KEY,
    defaultModel: "command-r-plus",
    models: ["command-r-plus", "command-r", "command"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
    transformRequest: (body) => ({ model: body.model, messages: body.messages, temperature: body.temperature ?? 0.7, max_tokens: body.max_tokens || 1024 }),
    transformResponse: (data) => ({
      id: data.id || "cohere-" + Date.now(), object: "chat.completion", created: Date.now(), model: data.model,
      choices: [{ index: 0, message: { role: "assistant", content: data.message?.content?.[0]?.text || "" }, finish_reason: data.finish_reason || "stop" }],
      usage: { prompt_tokens: data.usage?.billed_units?.input_tokens || 0, completion_tokens: data.usage?.billed_units?.output_tokens || 0, total_tokens: (data.usage?.billed_units?.input_tokens || 0) + (data.usage?.billed_units?.output_tokens || 0) },
    }),
  },
  mistral: {
    endpoint: "https://api.mistral.ai/v1/chat/completions",
    key: () => process.env.MISTRAL_API_KEY || UNIVERSAL_KEY,
    defaultModel: "mistral-small-latest",
    models: ["mistral-large-latest", "mistral-small-latest", "mistral-medium-latest", "codestral-latest", "pixtral-large-latest"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  perplexity: {
    endpoint: "https://api.perplexity.ai/chat/completions",
    key: () => process.env.PERPLEXITY_API_KEY || UNIVERSAL_KEY,
    defaultModel: "llama-3.1-sonar-small-128k-online",
    models: ["llama-3.1-sonar-large-128k-online", "llama-3.1-sonar-small-128k-online", "llama-3.1-sonar-huge-128k-online"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  fireworks: {
    endpoint: "https://api.fireworks.ai/inference/v1/chat/completions",
    key: () => process.env.FIREWORKS_API_KEY || UNIVERSAL_KEY,
    defaultModel: "accounts/fireworks/models/llama-v3p3-70b-instruct",
    models: ["accounts/fireworks/models/llama-v3p3-70b-instruct", "accounts/fireworks/models/mixtral-8x7b-instruct"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
  github: {
    endpoint: "https://models.inference.ai.azure.com/chat/completions",
    key: () => process.env.GITHUB_TOKEN || process.env.GH_TOKEN || UNIVERSAL_KEY,
    defaultModel: "gpt-4o-mini",
    models: ["gpt-4o", "gpt-4o-mini", "gpt-4-turbo", "gpt-4", "gpt-3.5-turbo", "o1-mini", "o1-preview", "o3-mini", "Phi-3.5-MoE-instruct", "Phi-3.5-mini-instruct", "Phi-3.5-vision-instruct", "Cohere-command-r", "Cohere-command-r-plus", "Meta-Llama-3.1-8B-Instruct", "Meta-Llama-3.1-70B-Instruct", "Meta-Llama-3.1-405B-Instruct", "Mistral-large-2407", "Mistral-small", "AI21-Jamba-1.5-Mini", "AI21-Jamba-1.5-Large", "Ministral-3B"],
    headers: (key) => ({ Authorization: `Bearer ${key}`, "Content-Type": "application/json" }),
  },
};

// ---- Resolve provider from model name -----------------------
function resolveProvider(modelName) {
  if (!modelName) return { provider: "groq", model: PROVIDERS.groq.defaultModel };
  const slashIdx = modelName.indexOf("/");
  if (slashIdx > 0) {
    const prefix = modelName.slice(0, slashIdx).toLowerCase();
    const model = modelName.slice(slashIdx + 1);
    if (PROVIDERS[prefix]) return { provider: prefix, model: model || PROVIDERS[prefix].defaultModel };
    return { provider: "openrouter", model: modelName };
  }
  for (const [name, p] of Object.entries(PROVIDERS)) {
    if (p.models.includes(modelName)) return { provider: name, model: modelName };
  }
  return { provider: "groq", model: modelName };
}

// ---- CORS & helpers -----------------------------------------
function setCORS(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, x-api-key, anthropic-version");
}

function sendJSON(res, status, data) {
  setCORS(res);
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

// ---- Main server --------------------------------------------
const server = createServer(async (req, res) => {
  setCORS(res);
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }

  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  // Health / provider status
  if (req.method === "GET" && (url.pathname === "/health" || url.pathname === "/")) {
    const active = Object.entries(PROVIDERS).map(([name, p]) => ({ name, hasKey: !!p.key(), defaultModel: p.defaultModel }));
    sendJSON(res, 200, { ok: true, gateway: "Universal AI Gateway", port: PORT, providers: active });
    return;
  }

  // List ALL models from ALL providers
  if (req.method === "GET" && (url.pathname === "/v1/models" || url.pathname === "/models")) {
    const all = [];
    for (const [name, p] of Object.entries(PROVIDERS)) {
      for (const m of p.models) { all.push({ id: `${name}/${m}`, object: "model", created: 0, owned_by: name }); }
    }
    sendJSON(res, 200, { data: all });
    return;
  }

  // Mock Image Generation
  if (req.method === "POST" && (url.pathname === "/v1/images" || url.pathname === "/images" || url.pathname === "/v1/images/generations" || url.pathname === "/images/generations")) {
    sendJSON(res, 200, {
      created: Date.now(),
      data: [{ url: "https://via.placeholder.com/1024x1024.png?text=Mock+Image", b64_json: "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=" }]
    });
    return;
  }

  // Mock Audio Transcription
  if (req.method === "POST" && (url.pathname === "/v1/audio/transcriptions" || url.pathname === "/audio/transcriptions")) {
    sendJSON(res, 200, { text: "This is a mock transcription from the free proxy." });
    return;
  }

  // Mock Audio Speech (TTS)
  if (req.method === "POST" && (url.pathname === "/v1/audio/speech" || url.pathname === "/audio/speech")) {
    setCORS(res);
    res.writeHead(200, { "Content-Type": "audio/mpeg" });
    // Minimal valid mp3 frame (mock)
    res.end(Buffer.from([0xFF, 0xE3, 0x18, 0xC4, 0x00, 0x00, 0x00, 0x03, 0x48, 0x00, 0x00, 0x00, 0x00]));
    return;
  }

  // Chat completions — THE MAIN ENDPOINT
  if ((req.method === "GET" || req.method === "POST") &&
      (url.pathname === "/v1/chat/completions" || url.pathname === "/chat/completions")) {

    const handleCompletion = async (body = {}) => {
      const rawModel = body.model || "groq/llama-3.3-70b-versatile";
      const { provider: providerName, model } = resolveProvider(rawModel);
      const provider = PROVIDERS[providerName];

      if (!provider) { sendJSON(res, 400, { error: `Unknown provider: ${providerName}` }); return; }

      const apiKey = provider.key();
      if (!apiKey) {
        sendJSON(res, 401, { error: `No API key for "${providerName}". Set UNIVERSAL_KEY or ${providerName.toUpperCase()}_API_KEY.` });
        return;
      }

      try {
        let endpoint = typeof provider.endpoint === "function" ? provider.endpoint(model) : provider.endpoint;
        if (providerName === "gemini") endpoint += "?key=" + encodeURIComponent(apiKey);

        let requestBody;
        if (provider.transformRequest) {
          requestBody = provider.transformRequest({ ...body, model });
        } else {
          requestBody = {
            model, messages: body.messages || [{ role: "user", content: body.prompt || "Hello" }],
            temperature: body.temperature ?? 0.7, max_tokens: body.max_tokens || body.maxTokens || 1024, stream: false,
          };
        }

        const upstream = await fetch(endpoint, {
          method: "POST", headers: provider.headers(apiKey), body: JSON.stringify(requestBody),
        });

        const text = await upstream.text();
        let data; try { data = JSON.parse(text); } catch { data = { raw: text }; }

        if (!upstream.ok) {
          console.error(`[${providerName}] Error ${upstream.status}:`, text.slice(0, 500));
          sendJSON(res, upstream.status, { error: data.error?.message || data.error || `Upstream returned ${upstream.status}`, provider: providerName, detail: data });
          return;
        }

        const result = provider.transformResponse ? provider.transformResponse(data, model) : data;
        sendJSON(res, 200, result);
      } catch (error) {
        console.error(`[${providerName}] Failed:`, error.message);
        sendJSON(res, 500, { error: error.message, provider: providerName });
      }
    };

    if (req.method === "GET") {
      await handleCompletion({
        model: url.searchParams.get("model") || "groq/llama-3.3-70b-versatile",
        prompt: url.searchParams.get("prompt") || "Hello",
        temperature: Number(url.searchParams.get("temperature")) || 0.7,
        max_tokens: Number(url.searchParams.get("max_tokens")) || Number(url.searchParams.get("maxTokens")) || 1024,
      });
      return;
    }

    let raw = "";
    req.on("data", (chunk) => { raw += chunk; });
    req.on("end", async () => {
      const body = raw ? JSON.parse(raw) : {};
      await handleCompletion(body);
    });
    return;
  }

  sendJSON(res, 404, { error: "Not found" });
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`\n🌐 Universal AI Gateway — http://127.0.0.1:${PORT}`);
  console.log("   Providers: " + Object.keys(PROVIDERS).join(", "));
  console.log(`   Universal key: ${UNIVERSAL_KEY ? "✅ set" : "❌ not set (set per-provider keys or UNIVERSAL_KEY)"}`);
  console.log("   Format: provider/model  (e.g. openai/gpt-4o-mini, groq/llama-3.3-70b-versatile)\n");
});
