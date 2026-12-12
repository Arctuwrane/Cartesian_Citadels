const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// CSS physical unit conversion (96 DPI standard: 1cm = 37.795px, 1mm = 3.7795px)
const PX_PER_CM = 37.7952755906;
const PX_PER_MM = 3.77952755906;

const CONFIG = {
  bgColor: "#0c2859",
  towerFill: "#415a85",
  towerBorder: "#c7e4db",
  towerDiameterPx: 3 * PX_PER_CM,     // 3 cm diameter
  borderWidthPx: 2 * PX_PER_MM,       // 2 mm border
  versionColor: "#ffffff",
  versionHeightPx: 0.25 * PX_PER_CM,  // 0.25 cm (1/4 of 1 cm) tall text
};

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function drawOctagon(x, y, radius, fillColor, strokeColor, lineWidth) {
  const sides = 8;
  // Offset by 22.5 degrees (PI / 8) so the top and bottom edges are flat
  const angleOffset = Math.PI / 8;

  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const angle = angleOffset + (i * 2 * Math.PI) / sides;
    const vx = x + radius * Math.cos(angle);
    const vy = y + radius * Math.sin(angle);

    if (i === 0) {
      ctx.moveTo(vx, vy);
    } else {
      ctx.lineTo(vx, vy);
    }
  }
  ctx.closePath();

  ctx.fillStyle = fillColor;
  ctx.fill();

  ctx.lineWidth = lineWidth;
  ctx.strokeStyle = strokeColor;
  ctx.stroke();
}

function drawVersion(canvasHeight) {
  const versionText = typeof GAME_VERSION !== "undefined" ? GAME_VERSION : "v0.0.0";
  const padding = 12; // Small gap from the screen edges

  ctx.fillStyle = CONFIG.versionColor;
  ctx.font = `${CONFIG.versionHeightPx}px sans-serif`;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";

  // Draws in the bottom-left corner
  ctx.fillText(versionText, padding, canvasHeight - padding);
}

function render() {
  const width = window.innerWidth;
  const height = window.innerHeight;

  ctx.fillStyle = CONFIG.bgColor;
  ctx.fillRect(0, 0, width, height);

  const centerX = width / 2;
  const centerY = height / 2;
  const radius = CONFIG.towerDiameterPx / 2;

  drawOctagon(
    centerX,
    centerY,
    radius,
    CONFIG.towerFill,
    CONFIG.towerBorder,
    CONFIG.borderWidthPx
  );

  drawVersion(height);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  render();
});

resizeCanvas();
render();
