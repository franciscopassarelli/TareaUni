// ======================
// 🌗 CAMBIO DE MODO DÍA/NOCHE
// ======================
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

// Recuperar el tema guardado
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  body.classList.add('dark');
  toggleButton.textContent = '🌙 Modo Noche';
} else {
  toggleButton.textContent = '🌞 Modo Día';
}

// Alternar entre modos
toggleButton.addEventListener('click', () => {
  body.classList.toggle('dark');
  const isDark = body.classList.contains('dark');
  toggleButton.textContent = isDark ? '🌙 Modo Noche' : '🌞 Modo Día';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});


// ======================
// 💬 MODAL DE CONTACTO
// ======================
const modal = document.getElementById('modal-contacto');
const btnContacto = document.getElementById('btn-contacto');
const cerrarModal = modal.querySelector('.cerrar');

// Abrir modal
btnContacto.addEventListener('click', () => {
  modal.classList.add('mostrar');
  document.body.style.overflow = 'hidden'; // Evita el scroll al abrir el modal
});

// Cerrar modal (botón “x”)
cerrarModal.addEventListener('click', cerrar);

// Cerrar al hacer clic fuera del contenido
window.addEventListener('click', (e) => {
  if (e.target === modal) cerrar();
});

// Función para cerrar el modal
function cerrar() {
  modal.classList.remove('mostrar');
  document.body.style.overflow = ''; // Restaura el scroll
}
