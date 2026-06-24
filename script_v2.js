const envoltura = document.querySelector(".envoltura-sobre");
const carta = document.querySelector(".carta");
const musica = document.getElementById("musica-fondo");

// Reproducir música al primer clic/toque (requerido por los navegadores)
let musicaIniciada = false;
document.addEventListener("click", () => {
  if (!musicaIniciada) {
    musica.play();
    musicaIniciada = true;
  }
}, { once: false });

// Intentar autoplay directo (funciona en algunos navegadores)
musica.play().catch(() => {
  // El navegador lo bloqueó, se activará al primer clic
});

document.addEventListener("click", (e) => {
  if (
    e.target.matches(".sobre") ||
    e.target.matches(".solapa-derecha") ||
    e.target.matches(".solapa-izquierda") ||
    e.target.matches(".corazon")
  ) {
    envoltura.classList.toggle("abierto");

  } else if (e.target.matches(".sobre *")) {
    if (!carta.classList.contains("abierta")) {
      carta.classList.add("mostrar-carta");

      setTimeout(() => {
        carta.classList.remove("mostrar-carta");
        carta.classList.add("abierta");
      }, 500);
      envoltura.classList.add("desactivar-sobre");
    } else {
      carta.classList.add("cerrando-carta");
      envoltura.classList.remove("desactivar-sobre");

      setTimeout(() => {
        carta.classList.remove("cerrando-carta");
        carta.classList.remove("abierta");
      }, 500);
    }
  }
});

function cargarFoto(input, imgId, placeholderId) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = document.getElementById(imgId);
    const placeholder = document.getElementById(placeholderId);
    img.src = e.target.result;
    img.style.display = 'block';
    placeholder.style.display = 'none';
  };
  reader.readAsDataURL(file);
}