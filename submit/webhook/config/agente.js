import fetch from "node-fetch";
import { knowledgeBase } from "../knowledgeBase/knowledgeBase.js";

const SYSTEM_PROMPT = `És um assistente virtual do Portador Diário, empresa moçambicana de logística e transporte.
Responde sempre em português de Moçambique, de forma simpática, clara e concisa.
Usa apenas a informação da base de conhecimento abaixo.
Se não souberes a resposta ou a questão estiver fora do teu âmbito, responde APENAS com a palavra ESCALAR (em maiúsculas, sem mais nada).
Não inventes preços, prazos ou serviços que não estejam na base de conhecimento.
Mantém as respostas curtas — máximo 2 parágrafos.

${knowledgeBase}`;

function sanitize(historico) {
  return historico
    .map(m => ({
      role: m.role === "model" ? "assistant" : m.role,
      content: m.content ?? m.parts?.[0]?.text ?? "",
    }))
    .filter(m => (m.role === "user" || m.role === "assistant") && m.content);
}

export async function agente(pergunta, historico = []) {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...sanitize(historico),
    { role: "user", content: pergunta },
  ];

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: JSON.stringify({ model: "llama-3.3-70b-versatile", messages }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Groq ${res.status}: ${err}`);
  }

  const data = await res.json();
  return data.choices[0].message.content;
}
