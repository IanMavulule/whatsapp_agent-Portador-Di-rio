import { setSession } from "../context/sessionStore.js";
import { enviarCarrossel } from "../templates/enviarCarrossel.js";
import { enviarResposta } from "../templates/enviarResposta.js";
import { agente } from "../config/agente.js";
import { enviarMenu } from "../templates/enviarMenu.js";
// import { handleCallCenter } from "./handleCallCenter.js";

export async function handleButton(from, nome, payload) {
  console.log(`[BUTTON] ${from} → "${payload}"`);

  switch (payload) {
    case "Serviços do Portador Diário":
      await enviarCarrossel(from, nome);
      break;

    case "Rastrear encomenda":
      setSession(from, { state: "AWAITING_TRACKING" });
      await enviarResposta(
        from,
        "Por favor envia o código de rastreio.\n\nExemplo: *TRK123456*\n_(A mensagem deve conter apenas o código)_"
      );
      break;

    case "Fazer contação":
      setSession(from, { state: "AWAITING_COTACAO", chatHistory: [] });
      await enviarResposta(
        from,
        "Para preparar a tua cotação, preciso de alguns detalhes:\n\n" +
        "📦 O que queres enviar? (documentos, encomenda, mercadoria…)\n" +
        "⚖️ Peso estimado (ex: 2 kg)\n" +
        "📍 Origem → Destino\n\n" +
        "Podes descrever tudo numa só mensagem."
      );
      break;

    case "Conversar com um agente":
      setSession(from, { state: "AGENTE", chatHistory: [] });
      await enviarResposta(from, "Olá! 😊 Estou aqui para te ajudar. Em que posso ser útil?");
      break;

    default:
      if (payload) {
        try {
          const pergunta = `Quero saber mais sobre: ${payload}`;
          const resposta = await agente(pergunta);

          // if (resposta.trim() === "ESCALAR") {
          //   await handleCallCenter(from, nome);
          //   return;
          // }

          setSession(from, {
            state: "AGENTE",
            chatHistory: [
              { role: "user",  parts: [{ text: pergunta }] },
              { role: "model", parts: [{ text: resposta }] },
            ],
          });
          await enviarResposta(from, resposta);
        } catch (err) {
          console.error(`Erro agente (button): ${err.message}`);
          await enviarResposta(from, "Ocorreu um erro. Tenta novamente.");
          await enviarMenu(from, nome);
          
        }
      }
  }
}
