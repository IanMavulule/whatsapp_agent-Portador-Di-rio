export async function formatarTracking(data) {
  const cliente = data.client
    ? `${data.client.name} ${data.client.lastname}`
    : "—";

  const dataRececao = data.reception_date
    ? new Date(data.reception_date).toLocaleDateString("pt-PT")
    : "—";

  return (
    `📦 *Rastreio: ${data.tracking}*

    *Descrição:* ${data.description}
    *Origem:* ${data.origin}
    *Destino:* ${data.destination}
    *Peso:* ${data.weight} kg
    *Data de chegada:* ${dataRececao}
    *Cliente:* ${cliente}`
  );
}