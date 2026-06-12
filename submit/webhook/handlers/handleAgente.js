import { getSession, setSession } from "../context/sessionStore.js";
import { enviarResposta } from "../templates/enviarResposta.js";
import { agente } from "../config/agente.js";
import { handleCallCenter } from "./handleCallCenter.js";
import { enviarMenu } from "../templates/enviarMenu.js";

export async function handleAgente(from, nome, texto) {
  try {
    const session   = getSession(from);
    const historico = (session?.chatHistory ?? []).slice(-6);

    const resposta = await agente(texto, historico);

    if (resposta.trim() === "ESCALAR") {
      await handleCallCenter(from, nome);
      return;
    }

    historico.push(
      { role: "user",      content: texto },
      { role: "assistant", content: resposta }
    );
    setSession(from, { chatHistory: historico });
    await enviarResposta(from, resposta);
  } catch (err) {
    console.error(`Erro agente: ${err.message}`);
    await enviarResposta(from, "Ocorreu um erro inesperado. Tenta novamente.");
    await enviarMenu(from, nome);
  }
}
