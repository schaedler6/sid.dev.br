'use strict';
const el = id => document.getElementById(id);
const form = el('leitura');
const review = el('texto');
const preview = el('revisao');
const subject = 'Resenha de Mendigos Digitais';
const destination = atob('c2NoYWVkbGVyNkBnbWFpbC5jb20=');

function count() {
  review.setCustomValidity('');
  el('total').textContent = review.value.length + ' / 1500';
}

function compose(text, name, permission) {
  const attribution = name.trim() || 'Leitor anônimo';
  const consent = permission === 'publico'
    ? 'Autorizo Sid Schaedler a publicar esta resenha no sid.dev.br com a assinatura indicada, após revisão.'
    : 'Somente para o autor. Não autorizo a publicação desta resenha.';
  return [subject, 'Uso da mensagem: ' + consent, 'Assinatura: ' + attribution, text.trim()].join('\n\n');
}

review.addEventListener('input', count);
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!review.value.trim()) {
    review.setCustomValidity('Escreva sua opinião antes de continuar.');
    review.reportValidity();
    return;
  }
  const body = compose(review.value, el('nome').value, form.elements.uso.value);
  el('previa').textContent = body;
  el('destino').textContent = destination;
  el('estado').textContent = '';
  const link = 'mailto:' + destination + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(body.replaceAll('\n', '\r\n'));
  const tooLong = link.length > 1900;
  el('abrir').hidden = tooLong;
  if (tooLong) el('abrir').removeAttribute('href');
  else el('abrir').href = link;
  el('ajuda').textContent = tooLong
    ? 'Para evitar que o aplicativo corte sua resenha, copie a mensagem completa e cole em um novo e-mail para o endereço acima.'
    : 'Se o aplicativo não abrir pelo TikTok, copie a mensagem e cole no seu e-mail. Confira se o texto está completo antes de enviar.';
  form.hidden = true;
  preview.hidden = false;
  el('titulo').focus();
});
el('editar').addEventListener('click', () => {
  preview.hidden = true;
  el('abrir').removeAttribute('href');
  el('previa').textContent = '';
  form.hidden = false;
  review.focus();
});
el('copiar').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(el('previa').textContent);
    el('estado').textContent = 'Mensagem copiada. Cole no seu e-mail e confirme o envio.';
  } catch {
    el('estado').textContent = 'Selecione o texto da mensagem acima e use a opção Copiar do seu aparelho.';
  }
});
form.hidden = false;
count();
