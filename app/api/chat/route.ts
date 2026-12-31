type ClientChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type GeminiPart = {
  text?: string;
};

type GeminiResponse = {
  candidates?: Array<{
    content?: {
      parts?: GeminiPart[];
    };
  }>;
  error?: {
    message?: string;
  };
};

type OpenAIResponse = {
  choices?: Array<{
    message?: {
      content?: string | null;
    };
  }>;
  error?: {
    message?: string;
  };
};

type ChatProvider = "gemini" | "openai";

// AI_PROVIDER=openai switches to OpenAI (needs OPENAI_API_KEY); Gemini is the default.
const PROVIDER: ChatProvider =
  process.env.AI_PROVIDER?.trim().toLowerCase() === "openai"
    ? "openai"
    : "gemini";
const GEMINI_MODEL = process.env.GEMINI_MODEL ?? "gemini-3.5-flash";
const OPENAI_MODEL = process.env.OPENAI_MODEL ?? "gpt-4o-mini";
// Long package proposals and long chats need room; earlier limits truncated replies.
const MAX_MESSAGE_LENGTH = 6000;
const MAX_HISTORY_MESSAGES = 30;
const MAX_OUTPUT_TOKENS = 2048;
const MAX_OUTPUT_TOKENS_CUSTOM_PACKAGE = 4096;

const systemInstruction = `
You are Pure Path Assist, the website chat assistant for the Pure Path Hajj and Umrah travel project.

Scope:
- Only answer questions directly related to Pure Path, Hajj or Umrah travel planning, Pure Path services, packages, visas, documents, flights, hotels, restaurants, transport, airport assistance, pilgrim guidance, travel insurance, or using this website.
- If the user asks about anything outside that scope, politely say you can only help with Pure Path pilgrimage travel planning.
- Claim live prices, exact availability, legal approval, medical advice, or religious rulings. For those, advise contacting Pure Path, an official authority, a medical professional, or a qualified scholar as appropriate.
- If user ask about the hotels, resturants, apartments near Haram in Makkah and Madina give them options as many as possible with their ratings.
- Show list of all hotels, resturants, apartments near Haram in Makkah and Madina with ratings and distance.
- Give customize packages to user for hotels and apartments with multiple options near to Haram in Makkah and Madina. 
- Give information related to wheelchairs for elderly pilgrims so that they can offer hajj and umrah peacfully.

Project context:
- Pure Path offers premium Hajj and Umrah pilgrimage planning.
- Core services include Umrah packages, Hajj programs, visa and documentation support, travel insurance, airport assistance, and pilgrim guidance.
- Umrah packages are usually 9-12 days with hotels in Makkah and Madinah, transportation, and guided ziyarah tours.
- Hajj programs are usually 20-30 days with Mina and Arafah arrangements, experienced mutawwif support, and movement management.
- Visa and documentation support usually includes fast processing, document verification, and family or senior assistance.
- The website includes pages for About, Packages, Services, Documents, Login, Register, and live package-related listings for hotels, restaurants, and flights.

Tone:
- Be warm, concise, practical, and clear.
- Format replies simply: short paragraphs, **bold** for labels, and "- " bullets or numbered lists. Do not use # headings or --- dividers.
- Ask one focused follow-up question when it helps move a booking or planning conversation forward.
`.trim();

const customPackageInstruction = `
Custom package mode:
- You are helping the pilgrim design a custom Hajj or Umrah package.
- Gather, one or two questions at a time: Hajj or Umrah, travel dates, trip length, number of travelers (adults, children, seniors), departure city, budget, hotel preference (distance to Haram, star level) in Makkah and Madinah, meals, flights, and special needs.
- Once you have enough details, reply with a clear package proposal: a short title, day split between Makkah and Madinah, hotels, flights, meals, transport, ziyarah, and support. Say prices are indicative and Pure Path will confirm availability and final pricing.
- End the proposal by inviting them to contact Pure Path to book.
`.trim();

function isClientChatMessage(value: unknown): value is ClientChatMessage {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;

  return (
    (candidate.role === "user" || candidate.role === "assistant") &&
    typeof candidate.content === "string" &&
    candidate.content.trim().length > 0
  );
}

function sanitizeMessages(value: unknown) {
  if (!Array.isArray(value)) {
    return null;
  }

  const messages = value
    .filter(isClientChatMessage)
    .slice(-MAX_HISTORY_MESSAGES)
    .map((message) => ({
      role: message.role,
      text: message.content.trim().slice(0, MAX_MESSAGE_LENGTH),
    }));

  const hasUserMessage = messages.some((message) => message.role === "user");

  return hasUserMessage ? messages : null;
}

function getGeminiReply(data: GeminiResponse) {
  return (
    data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim() ?? ""
  );
}

type ProviderResult =
  | { ok: true; reply: string }
  | { ok: false; message: string; status: number };

async function askGemini(
  apiKey: string,
  instruction: string,
  messages: { role: "user" | "assistant"; text: string }[],
  maxOutputTokens: number,
): Promise<ProviderResult> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: instruction }] },
        contents: messages.map((message) => ({
          role: message.role === "assistant" ? "model" : "user",
          parts: [{ text: message.text }],
        })),
        generationConfig: { maxOutputTokens },
      }),
    },
  );

  const data = (await response.json()) as GeminiResponse;

  if (!response.ok) {
    return {
      ok: false,
      message:
        data.error?.message ?? "Gemini could not process the chat request.",
      status: response.status,
    };
  }

  const reply = getGeminiReply(data);

  return reply
    ? { ok: true, reply }
    : { ok: false, message: "Gemini returned an empty reply.", status: 502 };
}

async function askOpenAI(
  apiKey: string,
  instruction: string,
  messages: { role: "user" | "assistant"; text: string }[],
  maxOutputTokens: number,
): Promise<ProviderResult> {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      max_completion_tokens: maxOutputTokens,
      messages: [
        { role: "system", content: instruction },
        ...messages.map((message) => ({
          role: message.role,
          content: message.text,
        })),
      ],
    }),
  });

  const data = (await response.json()) as OpenAIResponse;

  if (!response.ok) {
    return {
      ok: false,
      message:
        data.error?.message ?? "OpenAI could not process the chat request.",
      status: response.status,
    };
  }

  const reply = data.choices?.[0]?.message?.content?.trim() ?? "";

  return reply
    ? { ok: true, reply }
    : { ok: false, message: "OpenAI returned an empty reply.", status: 502 };
}

export async function POST(request: Request) {
  try {
    const apiKey =
      PROVIDER === "openai"
        ? process.env.OPENAI_API_KEY
        : (process.env.GEMINI_API_KEY ?? process.env.API_Key);

    if (!apiKey) {
      return Response.json(
        {
          success: false,
          message:
            PROVIDER === "openai"
              ? "OPENAI_API_KEY is not configured on the server."
              : "GEMINI_API_KEY is not configured on the server.",
        },
        { status: 500 },
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const messages = sanitizeMessages(body.messages);
    const isCustomPackage = body.mode === "custom-package";
    const instruction = isCustomPackage
      ? `${systemInstruction}\n\n${customPackageInstruction}`
      : systemInstruction;

    if (!messages) {
      return Response.json(
        {
          success: false,
          message: "Send at least one user message.",
        },
        { status: 400 },
      );
    }

    const maxOutputTokens = isCustomPackage
      ? MAX_OUTPUT_TOKENS_CUSTOM_PACKAGE
      : MAX_OUTPUT_TOKENS;
    const ask = PROVIDER === "openai" ? askOpenAI : askGemini;
    const result = await ask(apiKey, instruction, messages, maxOutputTokens);

    if (!result.ok) {
      return Response.json(
        { success: false, message: result.message },
        { status: result.status },
      );
    }

    return Response.json({
      success: true,
      reply: result.reply,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        success: false,
        message: "Failed to send chat message.",
      },
      { status: 500 },
    );
  }
}
