import { getSession, setSession, clearSession } from "../context/sessionStore.js";
import { enviarResposta } from "../templates/enviarResposta.js";
import { enviarMenu } from "../templates/enviarMenu.js";
import { agente } from "../config/agente.js";
import { handleCallCenter } from "./handleCallCenter.js";

export async function     handleCotacao(from, nome, texto) {
  try {
    const session   = getSession(from);
    const historico = (session?.chatHistory ?? []).slice(-6);
    const pergunta  = `Cotação pedida pelo cliente: ${texto}`;

    const resposta = await agente(pergunta, historico);

    if (resposta.trim() === "ESCALAR") {
      await handleCallCenter(from, nome);
      return;
    }

    historico.push(
      { role: "user",      content: pergunta },
      { role: "assistant", content: resposta }
    );

    setSession(from, { state: "AGENTE", chatHistory: historico });
    await enviarResposta(from, resposta);
  } catch (err) {
    console.error(`Erro cotação: ${err.message}`);
    clearSession(from);
    await enviarResposta(from, "Não consegui processar a cotação agora. Tenta novamente.");
  }
}
