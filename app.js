const cards = document.querySelectorAll('.card');
const colorDisplay = document.getElementById('color-display');
let currentAudio = null;

// Música de fondo
const musica = document.getElementById("musica-fondo");
musica.volume = 0.4;

// Mapa de colores a hex
const colorMap = {
  rojo: "#ff2e2e",
  azul: "#2e6bff",
  amarillo: "#ffdb2e"
};

// Iniciar música de fondo al primer toque de usuario
function iniciarMusicaFondo() {
  musica.play().catch(() => {
    console.log("Autoplay bloqueado.");
  });
  document.body.removeEventListener('click', iniciarMusicaFondo);
  document.body.removeEventListener('touchstart', iniciarMusicaFondo);
}

// Escuchar primer toque o click
document.body.addEventListener('click', iniciarMusicaFondo);
document.body.addEventListener('touchstart', iniciarMusicaFondo);

// Interacción con las cartas
cards.forEach(card => {
  card.addEventListener('click', () => {
    const color = card.dataset.color;
    const audio = document.getElementById(`audio-${color}`);
    const hexColor = colorMap[color];

    // Detener audio de carta anterior
    if (currentAudio && currentAudio !== audio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    // Reproducir audio del color
    audio.currentTime = 0;
    audio.play();
    currentAudio = audio;

    // Mostrar nombre del color arriba
    colorDisplay.textContent = color.toUpperCase();
    colorDisplay.style.color = hexColor;
    colorDisplay.classList.add('visible');

    // Resetear otras cartas
    cards.forEach(c => {
      c.classList.remove('active');
      c.style.borderColor = "white";
      c.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
      c.style.backgroundColor = colorMap[c.dataset.color]; // volver al color inicial
    });

    // Activar carta tocada
    card.classList.add('active');
    card.style.borderColor = hexColor;
    card.style.boxShadow = `0 0 25px ${hexColor}`;
    card.style.backgroundColor = hexColor; // fondo completo del color
  });
});