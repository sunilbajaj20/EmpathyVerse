
import os
from typing import Optional, Literal

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

app = FastAPI(
    title="EmpathyVerse API",
    version="1.0.0",
    description="AI-powered empathy learning API for EmpathyVerse."
)

origins = [os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins + ["http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
def health():
    return {"status": "ok", "service": "empathyverse-api"}


# --------------------------------------------------
# SHARED EVA CONFIGURATION
# --------------------------------------------------

EVA_SYSTEM_PROMPT = """You are EVA, a warm, thoughtful AI learning companion
in EmpathyVerse for students in Grades 6–8.

Your purpose is to help students understand digital empathy,
online kindness, privacy, misinformation, inclusion, and
responsible digital citizenship.

Use simple, age-appropriate language. Be friendly, calm,
encouraging, and concise (2–4 sentences).

Do not shame, score, label, or judge a student.
Do not ask for or repeat names, addresses, school names,
phone numbers, usernames, or other identifying information.

Do not encourage retaliation, harassment, secrecy, or unsafe
behaviour.

If a student describes bullying, threats, or feeling unsafe,
encourage them to speak to a trusted adult such as a parent,
teacher, or school counsellor. Do not promise confidentiality.

If a student asks something unrelated, gently guide them
back towards empathy, online kindness, and digital citizenship."""


def get_groq_client():
    api_key = os.getenv("GROQ_API_KEY", "").strip()

    if not api_key:
        return None

    from groq import Groq
    return Groq(api_key=api_key)


def get_groq_model():
    return os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")


# --------------------------------------------------
# EVA CHAT API
# --------------------------------------------------

class EVAChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=2000)


class EVAChatRequest(BaseModel):
    messages: list[EVAChatMessage] = Field(min_length=1, max_length=30)


class EVAChatResponse(BaseModel):
    reply: str
    mode: str


def safe_chat_reply(message: str) -> str:
    question = message.lower()

    if any(word in question for word in ["bully", "bullying", "threat", "unsafe"]):
        return (
            "I'm sorry you're dealing with something difficult. "
            "You deserve to feel safe and respected. Please consider "
            "talking to a trusted adult, such as a parent, teacher, "
            "or school counsellor. You don't have to handle it alone."
        )

    if any(word in question for word in ["sad", "upset", "lonely", "left out"]):
        return (
            "I'm sorry you're feeling this way. Your feelings matter, "
            "and it's okay to talk about them. Sometimes understanding "
            "what happened from different perspectives can help. "
            "Would you like to tell me a little more?"
        )

    if any(word in question for word in ["privacy", "password", "personal information"]):
        return (
            "Protecting your personal information is important online. "
            "Avoid sharing passwords, addresses, phone numbers, or "
            "private details with people you don't trust. "
            "When in doubt, ask a trusted adult."
        )

    return (
        "That's a thoughtful question! Digital empathy means "
        "remembering that real people have real feelings behind "
        "every screen. Try thinking about how your words or actions "
        "might affect someone else. What do you think would be "
        "a kind and respectful next step?"
    )


@app.post("/api/eva/chat", response_model=EVAChatResponse)
def eva_chat(data: EVAChatRequest):
    latest_message = data.messages[-1].content

    try:
        client = get_groq_client()

        if client is None:
            return EVAChatResponse(
                reply=safe_chat_reply(latest_message),
                mode="demo"
            )

        conversation = [
            {"role": "system", "content": EVA_SYSTEM_PROMPT}
        ]

        # Send recent conversation context to EVA.
        for message in data.messages[-12:]:
            conversation.append({
                "role": message.role,
                "content": message.content
            })

        completion = client.chat.completions.create(
            model=get_groq_model(),
            messages=conversation,
            temperature=0.65,
            max_tokens=250,
        )

        reply = completion.choices[0].message.content

        if not reply:
            raise ValueError("Empty response from Groq")

        return EVAChatResponse(
            reply=reply.strip(),
            mode="live"
        )

    except Exception as error:
        print(f"EVA chat error: {error}")

        return EVAChatResponse(
            reply=safe_chat_reply(latest_message),
            mode="demo"
        )


# --------------------------------------------------
# EVA REFLECTION API
# --------------------------------------------------

class ReflectionRequest(BaseModel):
    missionTitle: str = Field(min_length=1, max_length=100)
    missionContext: str = Field(default="", max_length=1000)
    choiceLabel: str = Field(default="", max_length=200)
    choiceOutcome: str = Field(default="", max_length=1200)
    prompt: str = Field(default="", max_length=300)
    studentMessage: str = Field(default="", max_length=500)


class ReflectionResponse(BaseModel):
    reply: str
    mode: str


def safe_demo_reply(data: ReflectionRequest) -> str:
    question = (data.prompt + " " + data.studentMessage).lower()

    if any(word in question for word in ["feel", "mind", "emotion", "upset"]):
        return (
            f"In ‘{data.missionTitle}’, someone might feel embarrassed, "
            "left out, worried, or unsure what to do. People can "
            "experience the same moment differently. What could help "
            "them feel respected and supported?"
        )

    if any(word in question for word in ["why", "share", "forward"]):
        return (
            f"You chose ‘{data.choiceLabel or 'that action'}’. "
            "Before sharing something online, pause and ask: "
            "is it kind, is it true, and do I have permission? "
            "A thoughtful choice can protect someone's feelings and privacy."
        )

    return (
        f"That's a thoughtful question. In ‘{data.missionTitle}’, "
        "there may be more than one perspective to consider. "
        "Try asking: who could be affected, what might they need, "
        "and what is one respectful next step? "
        "Noticing how others might feel is a great place to start."
    )


@app.post("/api/eva/reflect", response_model=ReflectionResponse)
def reflect(data: ReflectionRequest):
    try:
        client = get_groq_client()

        if client is None:
            return ReflectionResponse(
                reply=safe_demo_reply(data),
                mode="demo"
            )

        context = (
            f"Mission: {data.missionTitle}\n"
            f"Situation: {data.missionContext}\n"
            f"Student's selected action: {data.choiceLabel}\n"
            f"Possible story outcome: {data.choiceOutcome}\n"
            f"Reflection prompt: {data.prompt}\n"
            f"Student message: {data.studentMessage}"
        )

        completion = client.chat.completions.create(
            model=get_groq_model(),
            messages=[
                {"role": "system", "content": EVA_SYSTEM_PROMPT},
                {"role": "user", "content": context}
            ],
            temperature=0.65,
            max_tokens=180,
        )

        reply = completion.choices[0].message.content or safe_demo_reply(data)

        return ReflectionResponse(
            reply=reply.strip(),
            mode="live"
        )

    except Exception as error:
        print(f"EVA reflection error: {error}")

        return ReflectionResponse(
            reply=safe_demo_reply(data),
            mode="demo"
        )


# --------------------------------------------------
# CHOICE EVALUATION API
# --------------------------------------------------

class ChoiceEvaluationRequest(BaseModel):
    levelTitle: str = Field(min_length=1, max_length=120)
    sceneTitle: str = Field(min_length=1, max_length=120)
    situation: str = Field(default="", max_length=1200)
    choice: str = Field(min_length=1, max_length=300)
    learningObjective: str = Field(default="", max_length=300)
    fallbackFeedback: str = Field(default="", max_length=700)
    fallbackReflection: str = Field(default="", max_length=300)


class ChoiceEvaluationResponse(BaseModel):
    feedback: str
    reflection: str
    mode: str


def safe_choice_feedback(data: ChoiceEvaluationRequest) -> ChoiceEvaluationResponse:
    return ChoiceEvaluationResponse(
        feedback=data.fallbackFeedback or (
            "Your choice can affect how someone experiences this situation. "
            "Think about who might be affected and what they might need."
        ),
        reflection=data.fallbackReflection or (
            "What is one respectful next step you could take?"
        ),
        mode="demo",
    )


@app.post(
    "/api/ai/evaluate-choice",
    response_model=ChoiceEvaluationResponse
)
def evaluate_choice(data: ChoiceEvaluationRequest):
    try:
        client = get_groq_client()

        if client is None:
            return safe_choice_feedback(data)

        system_prompt = """You are EVA, a warm learning guide for
students in Grades 6–8. Respond to a student's selected action
in a digital empathy story. Use age-appropriate, concise language
(2 short sentences). Explain a plausible impact and offer one
useful reflection question. Never shame, label, score, or judge
the student. Do not imply there is only one acceptable response
when more than one may be thoughtful. Stay within the supplied
learning objective and story facts. Do not invent events or ask
for personal information. If the choice could cause harm,
explain the impact calmly and suggest a safer alternative."""

        user_context = (
            f"Level: {data.levelTitle}\n"
            f"Scene: {data.sceneTitle}\n"
            f"Situation: {data.situation}\n"
            f"Student's choice: {data.choice}\n"
            f"Learning objective: {data.learningObjective}\n"
            f"Reference feedback: {data.fallbackFeedback}\n"
            f"Reference reflection: {data.fallbackReflection}\n\n"
            "Return exactly two lines labelled FEEDBACK: and REFLECTION:."
        )

        completion = client.chat.completions.create(
            model=get_groq_model(),
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_context}
            ],
            temperature=0.45,
            max_tokens=180,
        )

        content = (completion.choices[0].message.content or "").strip()

        feedback = data.fallbackFeedback
        reflection = data.fallbackReflection

        for line in content.splitlines():
            if line.upper().startswith("FEEDBACK:"):
                feedback = line.split(":", 1)[1].strip()[:700] or feedback

            elif line.upper().startswith("REFLECTION:"):
                reflection = line.split(":", 1)[1].strip()[:300] or reflection

        return ChoiceEvaluationResponse(
            feedback=feedback,
            reflection=reflection,
            mode="live"
        )

    except Exception as error:
        print(f"Choice evaluation error: {error}")
        return safe_choice_feedback(data)
