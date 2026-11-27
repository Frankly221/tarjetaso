const tarjeta = document.querySelector('.tarjeta');
const formulario = document.querySelector('#formulario');
const nombre = document.querySelector('#nombre');
const bienvenida = document.querySelector('#bienvenida');
const mensaje = document.querySelector('#mensaje');
const dedicatoria = document.querySelector('#dedicatoria');
const destinatario = document.querySelector('#destinatario');
const reflexion = document.querySelector('#reflexion');
const volver = document.querySelector('#volver');
const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

const reflexiones = [
  'Hay etapas en las que avanzar significa dar un paso pequeño y otras en las que toca esperar. En ambas, Dios te acompaña. Que Él te dé paz en la espera y fuerzas para vivir con fe esta etapa.',
  'Tal vez hoy no tengas todas las respuestas. Pídele a Dios claridad para el paso que puedes dar hoy y paciencia para lo que aún necesita tiempo. Que su paz te acompañe mientras sigues adelante.',
  'Que Dios te dé paz para esperar, valentía para dar el siguiente paso y gratitud para reconocer lo bueno de este día. Que en cada etapa encuentres un momento para descansar en Él.',
  '[Nombre], si hoy la espera pesa, puedes hablar con Dios de lo que te preocupa. Que Él te sostenga en los días difíciles y te dé fuerzas para dar con fe el siguiente paso.',
];

let mostrandoMensaje = false;

nombre.addEventListener('input', () => nombre.setCustomValidity(''));

formulario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  if (mostrandoMensaje) return;

  const nombreEscrito = nombre.value.trim();
  if (!nombreEscrito) {
    nombre.setCustomValidity('Escribe tu nombre para ver tu tarjeta.');
    nombre.reportValidity();
    return;
  }

  mostrandoMensaje = true;
  if (!reducirMovimiento.matches && typeof bienvenida.animate === 'function') {
    nombre.blur();
    const salida = bienvenida.animate(
      [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-0.5rem)' }],
      { duration: 150, easing: 'ease-in' },
    );
    await salida.finished.catch(() => {});
  }

  destinatario.textContent = nombreEscrito;
  const indice = Math.floor(Math.random() * reflexiones.length);
  reflexion.textContent = reflexiones[indice].replace('[Nombre]', () => nombreEscrito);
  bienvenida.hidden = true;
  mensaje.hidden = false;
  tarjeta.dataset.vista = 'mensaje';
  dedicatoria.focus();
  mostrandoMensaje = false;
});

volver.addEventListener('click', () => {
  mensaje.hidden = true;
  bienvenida.hidden = false;
  tarjeta.dataset.vista = 'bienvenida';
  nombre.focus();
  nombre.select();
});
