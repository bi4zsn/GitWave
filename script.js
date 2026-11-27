// Navbar muda ao rolar
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("rolou", window.scrollY > 50);
});

// Menu mobile
const menu = document.getElementById("menu");
document.getElementById("menuBtn").addEventListener("click", () => menu.classList.toggle("aberto"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("aberto")));

// Animação ao aparecer na tela + contadores
const observer = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visivel");
    e.target.querySelectorAll(".contador").forEach(animarContador);
    observer.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function animarContador(el) {
  const alvo = +el.dataset.alvo;
  let atual = 0;
  const passo = Math.ceil(alvo / 60);
  const timer = setInterval(() => {
    atual = Math.min(atual + passo, alvo);
    el.textContent = atual + (atual === alvo ? "+" : "");
    if (atual === alvo) clearInterval(timer);
  }, 25);
}

// Lightbox da galeria
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
document.querySelectorAll(".grid-galeria img").forEach(img => {
  img.addEventListener("click", () => {
    lightboxImg.src = img.src.replace("500/500", "1000/1000");
    lightbox.classList.add("ativo");
  });
});
lightbox.addEventListener("click", () => lightbox.classList.remove("ativo"));

// Formulário de contato
document.getElementById("formContato").addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("msgSucesso").textContent = "✅ Mensagem enviada com sucesso! Obrigado.";
  e.target.reset();
});
