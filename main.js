// Divide el texto del título en letras individuales para animarlas por separado
const titulo = document.getElementById("titulo");
const texto = titulo.textContent;
titulo.textContent = "";

texto.split("").forEach((caracter) => {
  const span = document.createElement("span");
  if (caracter === " ") {
    span.className = "espacio";
  } else {
    span.className = "letra";
    span.textContent = caracter;
  }
  titulo.appendChild(span);
});

const letras = document.querySelectorAll(".letra");

// Animación de entrada: las letras caen girando, una tras otra
function animarEntrada() {
  const tl = gsap.timeline();

  tl.fromTo(
    letras,
    { y: -300, opacity: 0, rotationX: -90, scale: 0.3 },
    {
      y: 0,
      opacity: 1,
      rotationX: 0,
      scale: 1,
      duration: 1.2,
      ease: "bounce.out",
      stagger: 0.08,
    }
  ).to(
    "#pista",
    { opacity: 1, duration: 0.8 },
    "-=0.4"
  );

  return tl;
}

// Animación continua: una "ola" suave que recorre las letras
function animarOla() {
  gsap.to(letras, {
    y: -20,
    duration: 0.6,
    ease: "sine.inOut",
    stagger: { each: 0.1, repeat: -1, yoyo: true },
  });
}

animarEntrada().eventCallback("onComplete", animarOla);

// Al pasar el mouse, cada letra salta y gira
letras.forEach((letra) => {
  letra.addEventListener("mouseenter", () => {
    gsap.fromTo(
      letra,
      { rotation: 0, scale: 1 },
      { rotation: 360, scale: 1.4, duration: 0.6, ease: "back.out(2)", yoyo: true, repeat: 1 }
    );
  });
});

// Clic en cualquier parte: reinicia la animación de entrada
document.body.addEventListener("click", () => {
  gsap.killTweensOf(letras);
  gsap.set("#pista", { opacity: 0 });
  animarEntrada().eventCallback("onComplete", animarOla);
});
