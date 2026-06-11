import fetch from "node-fetch";
import fs from "fs";

const ACCESS_TOKEN   = "EAAa70nZCBdV0BRplq2k90fKiKWDZCZCuivwa9kiaNM5tkNJZAQL1goiQd57XWqvaiZAuOypbAB8YEJe5LoPypsOqNG2CvfPkIuNAWKBQbCis2TZCfMDBh5EWTNyDZCeZAEEXITUWNTAzYFXdwEO3oerc7sIBoPnMG193Wc0YqUMDHze9rzKQGKR7TMwvopbFeLml2AZDZD";
const WABA_ID        = "1660749468486506";
const PHONE_NUMBER_ID = "1190148217508527";
const APP_ID = "1895362621175133";


const CARD_IMAGES = [
  "./assets/services-national.png",
  "./assets/services-international.png",
  "./assets/services-postal.png",
  "./assets/services-land.png",
  "./assets/services-Drop-off.png",
  "./assets/services-passanger.png",
];


const CARDS_DATA = [
  {
    body: "📦 *Envio Doméstico*\nEnvios rápidos, seguros e fiáveis entre todas as províncias e distritos de Moçambique, ligando empresas e pessoas de norte a sul do país.",
    button: "Envio Doméstico",
  },
  {
    body: "✈️ *Envios Internacional*\nLigamos Moçambique aos principais mercados internacionais com rotas seguras, rastreio completo e fiabilidade em cada envio.",
    button: "Envios Internacional",
  },
  {
    body: "📮 *Serviço Postal Móvel*\nSistema ágil e acessível de transporte de encomendas até 20 kg, conectando cidades e distritos de Moçambique.",
    button: "Serviço Postal Móvel",
  },
  {
    body: "🚚 *Envio Terrestre (Frota Própria)*\nTransporte nacional com frota própria — maior controlo, rapidez e custos acessíveis em todo o território.",
    button: "Envio Terrestre",
  },
  {
    body: "🇿🇦 *Drop-Off África do Sul*\nEncomendas e mercadorias entre Maputo e Joanesburgo. Rota directa nos dois sentidos, com segurança e rapidez.",
    button: "Drop-Off África do Sul",
  },
  {
    body: "🚌 *Transporte de Passageiros*\nViagens mediante reserva entre Maputo e Joanesburgo, com conforto e segurança em cada trajecto.",
    button: "Transporte Passageiros",
  },
];

async function uploadImage(imagePath) {
  if (!fs.existsSync(imagePath)) {
    throw new Error(`Ficheiro não encontrado: ${imagePath}`);
  }

  const fileBuffer = fs.readFileSync(imagePath);
  const mimeType   = imagePath.endsWith(".png") ? "image/png" : "image/jpeg";
  const fileName   = imagePath.split("/").pop();

  // 1a. Iniciar sessão de upload
  const initRes = await fetch(
    `https://graph.facebook.com/v19.0/app/uploads` +
    `?file_length=${fileBuffer.length}&file_type=${mimeType}&file_name=${fileName}`,
    { method: "POST", headers: { Authorization: `Bearer ${ACCESS_TOKEN}` } }
  );
  const initData = await initRes.json();
  if (!initData.id) throw new Error(`Erro ao iniciar upload: ${JSON.stringify(initData)}`);

  // 1b. Enviar o ficheiro
  const uploadRes = await fetch(
    `https://graph.facebook.com/v19.0/${initData.id}`,
    {
      method: "POST",
      headers: {
        Authorization:  `OAuth ${ACCESS_TOKEN}`,
        "file_offset":  "0",
        "Content-Type": mimeType,
      },
      body: fileBuffer,
    }
  );
  const uploadData = await uploadRes.json();
  if (!uploadData.h) throw new Error(`Erro no upload: ${JSON.stringify(uploadData)}`);

  console.log(`✅ ${fileName} → handle: ${uploadData.h}`);
  return uploadData.h;
}

async function submitCarouselTemplate(handles) {
  const cards = CARDS_DATA.map((card, i) => ({
    components: [
      {
        type:   "HEADER",
        format: "IMAGE",
        example: { header_handle: [handles[i]] },
      },
      {
        type: "BODY",
        text: card.body,
      },
      {
        type: "BUTTONS",
        buttons: [
          { type: "QUICK_REPLY", text: card.button },
        ],
      },
    ],
  }));

  const body = {
    name:     "portador_diario_servicos_carousel",
    language: "pt_PT",
    category: "MARKETING",
    components: [
      {
        type: "BODY",
        text: "Olá {{1}}! 👋\nConheça os serviços do *Portador Diário* e escolha o que mais se adapta a si.",
        example: { body_text: [["João"]] },
      },
      {
        type:  "CAROUSEL",
        cards: cards,
      },
    ],
  };

  const res = await fetch(
    `https://graph.facebook.com/v19.0/${WABA_ID}/message_templates`,
    {
      method:  "POST",
      headers: {
        Authorization:  `Bearer ${ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  const data = await res.json();

  if (data.id) {
    console.log(`\n✅ Template submetido com sucesso!`);
    console.log(`   ID:     ${data.id}`);
    console.log(`   Status: ${data.status}`);
    console.log(`\n⏳ Aguarda aprovação da Meta (geralmente minutos a 24h).`);
  } else {
    console.error(`\n❌ Erro ao submeter template:`);
    console.error(JSON.stringify(data, null, 2));
  }
}

async function main() {
  console.log("📤 A fazer upload das 6 imagens...\n");

  const handles = [];
  for (const imgPath of CARD_IMAGES) {
    const handle = await uploadImage(imgPath);
    handles.push(handle);
  }

  console.log("\n📋 Todos os handles obtidos:", handles);
  console.log("\n🚀 A submeter o template...\n");

  await submitCarouselTemplate(handles);
}

main().catch(console.error);