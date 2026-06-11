import dotenv from "dotenv";
dotenv.config();

export const API_URL = `https://graph.facebook.com/v19.0/${process.env.PHONE_NUMBER_ID}/messages`;

export const headers = {
  "Authorization": `Bearer ${process.env.WHATSAPP_TOKEN}`,
  "Content-Type": "application/json",
};