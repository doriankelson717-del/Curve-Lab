const canvas = document.getElementById("curveCanvas");
const ctx = canvas.getContext("2d");

const cx = canvas.width / 2;
const cy = canvas.height / 2;
const r = 200;

ctx.beginPath();

for (let t = 0; t < Math.PI * 2; t += 0.01) {
  const x = cx + r * Math.cos(t);
  const y = cy + r * Math.sin(t);  

  if (t === 0) {
    ctx.moveTo(x, y);
  } else {
    ctx.lineTo(x, y);
  }
}

ctx.stroke();  // paints the path you just built