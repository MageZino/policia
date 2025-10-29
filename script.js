// === Transição com logo e barra ===
function navigateTo(page) {
  const overlay = document.querySelector('.transition');

  // Adiciona o conteúdo visual da transição
  overlay.innerHTML = `
    <img src="assets/img/Gemini_Generated_Image_vr24hivr24hivr24-removebg-preview.png" alt="Logo PMMG">
    <div class="loading-bar"></div>
  `;
  
  overlay.classList.add('active');

  // Aguarda a animação da barra antes de mudar de página
  setTimeout(() => {
    window.location.href = page;
  }, 800);
}

// === Carrossel manual ===
let slideIndex = 0;

function showSlide(n) {
  const slides = document.querySelectorAll('.slide');
  if (slides.length === 0) return; // Evita erro se não houver slides

  // Atualiza o índice do slide
  slideIndex += n;

  if (slideIndex >= slides.length) slideIndex = 0;
  if (slideIndex < 0) slideIndex = slides.length - 1;

  // Esconde todos e mostra o slide atual
  slides.forEach(s => s.classList.remove('active'));
  slides[slideIndex].classList.add('active');
}

// Controladores do carrossel
function changeSlide(n) {
  showSlide(n);
}

// Inicializa o primeiro slide assim que a página carregar
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    slides.forEach(s => s.classList.remove('active'));
    slides[0].classList.add('active'); // mostra o primeiro
    slideIndex = 0;
  }
});
