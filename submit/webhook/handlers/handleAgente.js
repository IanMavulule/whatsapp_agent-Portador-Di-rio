import { getSession, setSession } from "../context/sessionStore.js";
import { enviarResposta } from "../templates/enviarResposta.js";
import { agente } from "../config/agente.js";
import { handleCallCenter } from "./handleCallCenter.js";

export async function handleAgente(from, nome, texto) {
  try {
    const session   = getSession(from);
    const historico = session?.chatHistory ?? [];

    const resposta = await agente(texto, historico);

    if (resposta.trim() === "ESCALAR") {
      await handleCallCenter(from, nome);
      return;
    }

    historico.push(
      { role: "user",  parts: [{ text: texto }] },
      { role: "model", parts: [{ text: resposta }] }
    );
    setSession(from, { chatHistory: historico });
    await enviarResposta(from, resposta);
  } catch (err) {
    console.error(`Erro agente: ${err.message}`);
    await enviarResposta(from, "Ocorreu um erro inesperado. Tenta novamente.");
  }
}
