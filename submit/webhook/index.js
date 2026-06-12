import express from "express";
import dotenv from "dotenv";
import { enviarBoasVindas } from "./templates/enviarBoasVindas.js";
import { enviarMenu } from "./templates/enviarMenu.js";
import { enviarResposta } from "./templates/enviarResposta.js";
import { getSession } from "./context/sessionStore.js";
import { handleButton } from "./handlers/handleButton.js";
import { handleTracking } from "./handlers/handleTracking.js";
import { handleCotacao } from "./handlers/handleCotacao.js";
import { handleAgente } from "./handlers/handleAgente.js";

dotenv.config();

const app  = express();
const PORT = 3000;
app.use(express.json());

const VERIFY_TOKEN = "portador_diario_token";

app.get("/webhook", (req, res) => {
  const { "hub.mode": mode, "hub.verify_token": token, "hub.challenge": challenge } = req.query;
  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.status(403).send("Token inválido");
  }
});

app.post("/webhook", async (req, res) => {
  res.sendStatus(200);

  const entry   = req.body.entry?.[0];
  const change  = entry?.changes?.[0]?.value;
  const message = change?.messages?.[0];
  const contact = change?.contacts?.[0];
  if (!message) return;

  const from = message.from;
  const nome = contact?.profile?.name || "Cliente";

  if (message.type === "button") {
    await handleButton(from, nome, message.button.payload);
    return;
  }

  if (message.type === "interactive" && message.interactive?.type === "button_reply") {
    await handleButton(from, nome, message.interactive.button_reply.id);
    return;
  }

  if (message.type === "text") {
    const session = getSession(from);

    console.log(message.text.body)

    if (!session) {
      await enviarBoasVindas(from, nome);
      return;
    }

    switch (session.state) {
      case "AWAITING_TRACKING":
        await handleTracking(from, nome, message.text.body);
        break;

      case "AWAITING_COTACAO":
        await handleCotacao(from, nome, message.text.body);
        break;

      case "AGENTE":
        await handleAgente(from, nome, message.text.body);
        break;

      case "CALL_CENTER":
        await enviarResposta(
          from,
          "A"
        );
        break;
    }
  }
});

app.listen(PORT, () => console.log(`Servidor na porta ${PORT}`));
