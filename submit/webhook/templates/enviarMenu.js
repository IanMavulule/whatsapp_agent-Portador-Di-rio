import fetch from "node-fetch";
import { API_URL, headers } from "../config/config.js";

export async function enviarMenu(to, nome) {
  const body = {
    messaging_product: "whatsapp",
    to,
    type: "template",
    template: {
      name: "menu",
      language: { code: "en" },
    },
  };

  const res  = await fetch(API_URL, { method: "POST", headers, body: JSON.stringify(body) });
  const data = await res.json();
  console.log("Boas-vindas enviadas:", JSON.stringify(data));
  return data;
}