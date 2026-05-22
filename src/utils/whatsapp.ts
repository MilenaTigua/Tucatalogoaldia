/**
 * Formats phone numbers into standard Ecuador format (e.g., removing leading 0, adding 593 prefix)
 */
export function cleanPhoneNumber(phone: string): string {
  let cleaned = phone.replace(/\D/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '593' + cleaned.slice(1);
  }
  return cleaned;
}

interface FormatOrderParams {
  clientName: string;
  clientPhone: string;
  clientCity: string;
  clientAddress: string;
  paymentMethod: 'transferencia' | 'deposito';
  itemsSummary: string;
  total: number;
  abono50: number;
  saldo50: number;
  docId: string;
}

/**
 * Generates the clean and structured promo text message for Ecuador 50/50 model
 */
export function generateOrderWhatsAppMessage({
  clientName,
  clientPhone,
  clientCity,
  clientAddress,
  paymentMethod,
  itemsSummary,
  total,
  abono50,
  saldo50,
  docId,
}: FormatOrderParams): string {
  const introHeader = `*📦 NUEVO PEDIDO DE CATÁLOGO (Ésika * Cyzone * L'Bel)*\n`;
  const clientSec = `\n👤 *DATOS DEL CLIENTE:*\n• *Nombre:* ${clientName}\n• *Teléfono:* ${clientPhone}\n• *Ubicación:* ${clientCity} - ${clientAddress}\n• *Método de Abono Inicial (50%):* ${
    paymentMethod === 'transferencia' ? '🏦 Transferencia Bancaria' : '💵 Depósito Corresponsal (Barrio)'
  }\n`;
  const summarySec = `\n🛍️ *DETALLE DEL PEDIDO (ID: #${docId.slice(-6).toUpperCase()}):*\n${itemsSummary}\n`;
  const pricingSec = `\n💰 *DESGLOSE DE PAGO (MODELO ESTRUCTURADO 50/50):*\n• *SUBTOTAL CATÁLOGO:* $${total.toFixed(2)}\n----------------------------------\n• *🔐 ABONO INICIAL HOY (50%):* $${abono50.toFixed(2)}\n• *🤝 SALDO A PAGAR AL RECIBIR (50%):* $${saldo50.toFixed(2)}\n`;
  
  const instructionsBank = paymentMethod === 'transferencia'
    ? `\n📌 _Por favor, facilíteme los datos bancarios para realizar el abono del 50% ($${abono50.toFixed(2)}) y proceder con la orden._`
    : `\n📌 _Deseo el código de corresponsal / cuenta para depositar el 50% ($${abono50.toFixed(2)}) de mi abono en el Banco del Barrio / Mi Vecino._`;

  const footer = `\n⚡ Generado desde el Catálogo Digital Inteligente`;

  return `${introHeader}${clientSec}${summarySec}${pricingSec}${instructionsBank}${footer}`;
}

/**
 * Builds the fully qualified wa.me redirect URL
 */
export function buildWhatsAppLink(vendorPhone: string, message: string): string {
  const cleanedVendor = cleanPhoneNumber(vendorPhone);
  return `https://wa.me/${cleanedVendor}?text=${encodeURIComponent(message)}`;
}
