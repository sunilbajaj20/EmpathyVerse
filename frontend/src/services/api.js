
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export async function evaluateChoice(payload) {
  try {
    const response = await fetch(`${API_URL}/api/ai/evaluate-choice`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('AI unavailable');
    }

    return await response.json();
  } catch {
    return {
      feedback: payload.fallbackFeedback,
      reflection: payload.fallbackReflection,
      mode: 'demo',
    };
  }
}

export async function reflectWithEVA(payload) {
  try {
    const response = await fetch(`${API_URL}/api/eva/reflect`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('EVA unavailable');
    }

    return await response.json();
  } catch {
    return {
      reply: 'Try looking at the moment from the other person’s point of view. What might they need right now?',
      mode: 'demo',
    };
  }
}

export async function chatWithEVA(messages) {
  try {
    const response = await fetch(`${API_URL}/api/eva/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) {
      throw new Error('EVA unavailable');
    }

    return await response.json();
  } catch {
    const latest =
      [...messages].reverse().find(message => message.role === 'user')?.content || '';

    const lower = latest.toLowerCase();

    // Basic safety fallback for sensitive disclosures.
    if (
      /(hurt myself|kill myself|suicid|want to die|unsafe|threaten|abuse|being hit)/i.test(lower)
    ) {
      return {
        reply: "I'm really glad you told me. You deserve help and you don't have to handle this alone. Please tell a trusted adult right now, such as a parent, teacher or school counsellor. If you are in immediate danger, move somewhere safe and contact local emergency help with an adult.",
        mode: 'demo',
      };
    }

    return {
      reply: "Thank you for sharing that with me. 💜 It sounds like this matters to you. What part of it feels hardest right now? We can think about one small, safe next step together. You can also talk to a trusted adult if you need support.",
      mode: 'demo',
    };
  }
}
