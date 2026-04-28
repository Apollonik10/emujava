let canvas, ctx;

function iniciarEmulador(jogoPath) {
  canvas = document.getElementById("screen");
  ctx = canvas.getContext("2d");

  canvas.width = 240;
  canvas.height = 320;

  // tela inicial fake (até integrar emulador real)
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#0f0";
  ctx.font = "14px monospace";
  ctx.fillText("Iniciando jogo...", 20, 150);

  setTimeout(() => {
    carregarJogoFake(jogoPath);
  }, 1000);
}

function carregarJogoFake(jogo) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#fff";
  ctx.fillText("Rodando:", 20, 140);
  ctx.fillText(jogo, 20, 160);

  // simulação de jogo
  animar();
}

function animar() {
  let x = 0;

  setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "lime";
    ctx.fillRect(x, 150, 20, 20);

    x += 5;
    if (x > canvas.width) x = 0;
  }, 100);
}