import fetch from "node-fetch"
import { API_URL, headers } from "../config/config.js"

export async function enviarResposta(to, message) {
    const body = {
        messaging_product: "whatsapp",
        to,
        type: "text",
        text: {
            body: message
        }
    }

    const res = await fetch(API_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(body)
    });
    const data = await res.json();
    console.log("Resposta WhatsApp:", JSON.stringify(data));
    return data;
}