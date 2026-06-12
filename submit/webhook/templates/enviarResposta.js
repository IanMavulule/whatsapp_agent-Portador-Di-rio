import fetch from "node-fetch"
import { API_URL, headers } from "../config/config.js"

export async function enviarResposta(to, message) {
    const text = (message || "").slice(0, 1024);
    console.log(`[enviarResposta] para=${to} chars=${text.length}`);

    const body = {
        messaging_product: "whatsapp",
        to,
        type: "interactive",
        interactive: {
            type: "button",
            body: { text },
            action: {
                buttons: [
                    {
                        type: "reply",
                        reply: { id: "menu", title: "Voltar ao Menu" },
                    },
                ],
            },
        },
    };

    const res = await fetch(API_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(body)
    });
    const data = await res.json();
    console.log("Resposta WhatsApp:", JSON.stringify(data));
    return data;
}