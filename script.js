const sim = document.getElementById("sim");
const nao = document.getElementById("nao");
const gif = document.getElementById("gif");
const giff = document.getElementById("giff");
const title = document.querySelector("h1");

let naoWidth = 120;
let naoHeight = 50;

let hoverInterval = null;

// função para aumentar o botão "não"
function crescerNao() {
  naoWidth += 40;
  naoHeight += 12;

  nao.style.width = naoWidth + "px";
  nao.style.height = naoHeight + "px";

  if (naoWidth >= window.innerWidth * 0.9) {
    nao.style.position = "fixed";
    nao.style.top = 0;
    nao.style.left = 0;
    nao.style.width = "100vw";
    nao.style.height = "100vh";
    nao.style.fontSize = "3rem";
  }
}

// função para trocar o gif qnd passar mouse ou tocar
function trocarGifSim() {
  gif.src = "https://media.tenor.com/K1_4ElBwmd0AAAAj/dare-aggie-dare-aggie-bunny.gif";
  giff.style.display = "none";
  gif.style.display = "block";
}

// PC: quando mouse entra no botão "sim"
sim.addEventListener("mouseenter", () => {
  trocarGifSim();
  if (!hoverInterval) {
    hoverInterval = setInterval(crescerNao, 400); // cresce continuamente
  }
});

// PC: quando mouse sai → para de crescer
sim.addEventListener("mouseleave", () => {
  clearInterval(hoverInterval);
  hoverInterval = null;
});

// Celular: dedo tocou
sim.addEventListener("touchstart", () => {
  trocarGifSim();
  if (!hoverInterval) {
    hoverInterval = setInterval(crescerNao, 400);
  }
});

// Celular: dedo arrastando em cima
sim.addEventListener("touchmove", () => {
  trocarGifSim();
});

// Celular: dedo saiu da área
sim.addEventListener("touchend", () => {
  clearInterval(hoverInterval);
  hoverInterval = null;
});

// Clique no sim → mantém a lógica normal + aumento
sim.addEventListener("click", () => {
  crescerNao();
  trocarGifSim();
});

// Clique no "não"
nao.addEventListener("click", () => {
  giff.style.display = "none";
  gif.src = "https://media1.tenor.com/m/9MTZhyfWTtkAAAAd/secret-life-of-pets-cute.gif";
  gif.style.display = "block";
  title.innerText = "YAY!";
  sim.style.display = "none";
  nao.style.display = "none";
});
