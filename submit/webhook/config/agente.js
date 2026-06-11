import { GoogleGenerativeAI } from "@google/generative-ai";
import { knowledgeBase } from "../knowledgeBase/knowledgeBase.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: `És um assistente virtual do Portador Diário, empresa moçambicana de logística e transporte.
Responde sempre em português de Moçambique, de forma simpática, clara e concisa.
Usa apenas a informação da base de conhecimento abaixo.
Se não souberes a resposta ou a questão estiver fora do teu âmbito, responde APENAS com a palavra ESCALAR (em maiúsculas, sem mais nada).
Não inventes preços, prazos ou serviços que não estejam na base de conhecimento.
Mantém as respostas curtas — máximo 2 parágrafos.

${knowledgeBase}`,
});

export async function agente(pergunta, historico = []) {
  const chat   = model.startChat({ history: historico });
  const result = await chat.sendMessage(pergunta);
  return result.response.text();
}
