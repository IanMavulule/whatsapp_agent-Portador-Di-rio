import { setSession } from "../context/sessionStore.js";
import { enviarResposta } from "../templates/enviarResposta.js";

export async function handleCallCenter(from, nome) {
  setSession(from, { state: "CALL_CENTER" });
  await enviarResposta(
    from,
    "A tua conversa foi encaminhada para a nossa equipa de suporte. Um agente entrará em contacto em breve. 🙏\n\n" +
    "Também podes contactar directamente:\n📞 +258 84 120 8151 / +258 82 120 8151\n📧 info@portadordiario.co.mz"
  );
  console.log(`[CALL CENTER] Escalado: ${from} (${nome})`);
}
