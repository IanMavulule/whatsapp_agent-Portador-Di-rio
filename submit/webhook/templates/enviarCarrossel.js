import fetch from "node-fetch";
import { API_URL, headers } from "../config/config.js";

export async function enviarCarrossel(to, nome) {
  const body = {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: {
      name: "portador_diario_servicos_carousel",
      language: { code: "pt_PT" },
      components: [
        {
          type: "body",
          parameters: [{ type: "text", text: nome }],
        },
        {
          type: "carousel",
          cards: [
            {
              card_index: 0,
              components: [{
                type: "header",
                parameters: [{ type: "image", image: { link: "https://portadordiario.co.mz/assets/img/services/services-national.png" } }],
              }],
            },
            {
              card_index: 1,
              components: [{
                type: "header",
                parameters: [{ type: "image", image: { link: "https://portadordiario.co.mz/assets/img/services/services-international.png" } }],
              }],
            },
            {
              card_index: 2,
              components: [{
                type: "header",
                parameters: [{ type: "image", image: { link: "https://portadordiario.co.mz/assets/img/services/services-postal.png" } }],
              }],
            },
            {
              card_index: 3,
              components: [{
                type: "header",
                parameters: [{ type: "image", image: { link: "https://portadordiario.co.mz/assets/img/services/services-land.png" } }],
              }],
            },
            {
              card_index: 4,
              components: [{
                type: "header",
                parameters: [{ type: "image", image: { link: "https://portadordiario.co.mz/assets/img/services/services-passanger.png" } }],
              }],
            },
            {
              card_index: 5,
              components: [{
                type: "header",
                parameters: [{ type: "image", image: { link: "https://portadordiario.co.mz/assets/img/services/services-passanger.png" } }],
              }],
            },
          ],
        },
      ],
    },
  };

  const res  = await fetch(API_URL, { method: "POST", headers, body: JSON.stringify(body) });
  const data = await res.json();
  console.log("Carrossel enviado:", JSON.stringify(data));
  return data;
}