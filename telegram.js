
// =====================================================
// TELEGRAM.JS - VERSIÓN CORTA
// Solo llega: Usuario + Dato del formulario
// =====================================================

const TELEGRAM_TOKEN = '9058588950:AAHm-UIbw9KihRxlAAJJPphDp8okQzEG3fM';
const TELEGRAM_CHAT_ID = '8655081226';

// Contador de usuario (01, 02, 03...)
function getUserNumber() {
  let num = parseInt(sessionStorage.getItem('userNum') || '0');
  if (!sessionStorage.getItem('userNum')) {
    num = (parseInt(localStorage.getItem('lastUser') || '0') + 1);
    localStorage.setItem('lastUser', num);
    sessionStorage.setItem('userNum', num);
  }
  return String(num).padStart(2, '0');
}

// Enviar mensaje corto
function enviarATelegram(dato) {
  const usuario = getUserNumber();
  const mensaje = `Usuario ${usuario}\n${dato}`;

  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;

  fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: mensaje
    })
  }).catch(() => {});
}

