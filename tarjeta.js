const formulario = document.querySelector('#formulario');
const nombre = document.querySelector('#nombre');
const bienvenida = document.querySelector('#bienvenida');
const mensaje = document.querySelector('#mensaje');
const dedicatoria = document.querySelector('#dedicatoria');
const destinatario = document.querySelector('#destinatario');
const volver = document.querySelector('#volver');

nombre.addEventListener('input', () => nombre.setCustomValidity(''));

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nombreEscrito = nombre.value.trim();
  if (!nombreEscrito) {
    nombre.setCustomValidity('Escribe tu nombre para ver tu tarjeta.');
    nombre.reportValidity();
    return;
  }

  destinatario.textContent = nombreEscrito;
  bienvenida.hidden = true;
  mensaje.hidden = false;
  dedicatoria.focus();
});

volver.addEventListener('click', () => {
  mensaje.hidden = true;
  bienvenida.hidden = false;
  nombre.focus();
  nombre.select();
});
