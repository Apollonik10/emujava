function baixarJogo(path) {
  const link = document.createElement('a');
  link.href = path;
  link.download = '';
  link.click();
}

function rodarJogo(path) {
  const emulator = document.getElementById('emulator');

  emulator.innerHTML = `
    <div class="phone">
      <canvas id="screen"></canvas>
      <div class="controls">
        <button>↑</button>
        <button>↓</button>
        <button>←</button>
        <button>→</button>
      </div>
    </div>
  `;

  iniciarEmulador(path);
}

function iniciarEmulador(jogo) {
  console.log("Rodando:", jogo);
  // aqui entra integração com emulador JS
}