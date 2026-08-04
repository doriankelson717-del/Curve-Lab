const canvas = document.getElementById("curveCanvas");
const ctx = canvas.getContext("2d");

const cx = canvas.width / 2;
const cy = canvas.height / 2;
const r = 200;
let a = 2;
let b = 3;

function drawCurve() {
  ctx.clearRect(0,0,canvas.width, canvas.height);
  ctx.beginPath();

  for (let t = 0; t < Math.PI * 2; t += 0.01) {
    const x = cx + r * Math.cos(a * t);
    const y = cy + r * Math.sin(b * t);

    if (t === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  }

  ctx.stroke();
}

drawCurve();
const aSlider = document.getElementById("aSlider");
const aVal = document.getElementById("aVal");

aSlider.addEventListener("input", ()=> {
  a = Number(aSlider.value);
  aVal.textContent = a;
  drawCurve();
})

const bSlider = document.getElementById("bSlider");
const bVal = document.getElementById("bVal");

bSlider.addEventListener("input", ()=> {
  b = Number(bSlider.value);
  bVal.textContent = b;
  drawCurve();
})