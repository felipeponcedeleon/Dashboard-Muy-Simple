// Capturamos el avatar por su ID
const avatarBtn = document.getElementById("avatarBtn");

// Capturamos el menú dropdown por su ID
const dropdownMenu = document.getElementById("dropdownMenu");

// Cuando el usuario hace clic en el avatar,
// mostramos u ocultamos el dropdown
avatarBtn.addEventListener("click", function() {
  dropdownMenu.classList.toggle("show");
});

// Si el usuario hace clic fuera del avatar o del menú,
// el dropdown se cierra automáticamente
window.addEventListener("click", function(event) {
  if (!event.target.matches("#avatarBtn")) {
    dropdownMenu.classList.remove("show");
  }
});