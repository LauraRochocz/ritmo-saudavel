const btnCalcularAgua = document.getElementById('btnCalcularAgua');
const pesoInput = document.getElementById('pesoInput');
const resultadoAgua = document.getElementById('resultadoAgua');

btnCalcularAgua.addEventListener('click', () => {
  const peso = parseFloat(pesoInput.value);

  if (!peso || peso < 30 || peso > 250) {
    resultadoAgua.style.color = '#f87171';
    resultadoAgua.textContent = 'Por favor, insira um peso válido entre 30kg e 250kg.';
    return;
  }

  const litros = ((peso * 35) / 1000).toFixed(2);
  const copos = Math.ceil((peso * 35) / 250);

  resultadoAgua.style.color = '#34d399';
  resultadoAgua.textContent = `Meta ideal: ${litros}L por dia (aprox. ${copos} copos de 250ml).`;
});

const btnIniciarTimer = document.getElementById('btnIniciarTimer');
const timerDisplay = document.getElementById('timerDisplay');
const statusTimer = document.getElementById('statusTimer');
let intervalo = null;

function tocarAlertaSonoro() {
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.4);
}

btnIniciarTimer.addEventListener('click', () => {
  if (intervalo) return;

  let segundos = 5;
  btnIniciarTimer.disabled = true;
  statusTimer.textContent = 'Focando no trabalho...';
  timerDisplay.textContent = `00:0${segundos}`;

  intervalo = setInterval(() => {
    segundos--;
    timerDisplay.textContent = `00:0${segundos}`;

    if (segundos <= 0) {
      clearInterval(intervalo);
      intervalo = null;
      btnIniciarTimer.disabled = false;
      tocarAlertaSonoro();
      statusTimer.textContent = '💧 Hora de beber água e esticar os braços!';
      timerDisplay.textContent = '00:05';
    }
  }, 1000);
});

const formCadastro = document.getElementById('formCadastro');
const emailInput = document.getElementById('emailInput');
const feedbackForm = document.getElementById('feedbackForm');

formCadastro.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regexEmail.test(email)) {
    feedbackForm.style.color = '#f87171';
    feedbackForm.textContent = 'Digite um endereço de e-mail válido.';
    return;
  }

  feedbackForm.style.color = '#34d399';
  feedbackForm.textContent = `Tudo certo! Enviamos o link de acesso para ${email}.`;
  emailInput.value = '';
});