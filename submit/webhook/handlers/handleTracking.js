import fetch from "node-fetch";
import { clearSession } from "../context/sessionStore.js";
import { enviarResposta } from "../templates/enviarResposta.js";
import { enviarMenu } from "../templates/enviarMenu.js";
import { formatarTracking } from "../templates/formatarTracking.js";

export async function handleTracking(from, nome, texto) {
  const codigo = texto.trim().toUpperCase();

  try {
    const res  = await fetch(`https://testedeployapi-production.up.railway.app/api/v1/tracking/${codigo}`);
    const json = await res.json();

    if (!json.success || !json.data) {
      await enviarResposta(from, `Não encontrei nenhuma encomenda com o código *${codigo}*.\n\nVerifica o código e tenta novamente.`);
    } else {
      const mensagem = await formatarTracking(json.data);
      await enviarResposta(from, mensagem);
      
    }
  } catch (err) {
    console.error(`Erro tracking: ${err.message}`, err.cause ?? "");
    await enviarResposta(from, "Não consegui consultar esse código agora. Tenta novamente mais tarde.");
  } finally {
    clearSession(from);
    await enviarMenu(from, nome);
  }
}
