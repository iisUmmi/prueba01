// Seleccionar elementos del DOM por su id (Sesión 11)
const formulario = document.getElementById('contactForm');
const mensaje = document.getElementById('mensaje');

// Escuchar el evento 'submit' del formulario (Sesión 11)
formulario.addEventListener('submit', function (event) {
  event.preventDefault(); // Evita que la página se recargue

  const celular = document.getElementById('celular').value.trim();
  const soloNumeros = /^[0-9]+$/;

  // Validación y respuesta visual inmediata en el DOM
  if (!soloNumeros.test(celular)) {
    mensaje.textContent = 'Error: El celular debe contener solo números.';
    mensaje.style.color = '#d93025';
    document.getElementById('celular').focus();
  } else {
    mensaje.textContent = '¡Formulario validado y enviado con éxito!';
    mensaje.style.color = '#188038';
  }
});