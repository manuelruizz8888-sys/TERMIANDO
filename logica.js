// FRASES AUTOMÁTICAS
const frases = [
    "Eres la mejor mamá del mundo 💖",
    "Gracias por todo lo que haces ❤️",
    "Eres mi inspiración 💐",
    "Te amo muchísimo mamá 💕"
];

setInterval(() => {
    document.getElementById("frase").innerText =
        frases[Math.floor(Math.random() * frases.length)];
}, 3000);

// ABRIR CARTA
function abrirCarta() {
    document.getElementById("sobre").style.transform = "scale(1)";
}

// CONTADOR DE TIEMPO (cambia tu fecha)
const nacimiento = new Date("2009-03-29");

function actualizarTiempo() {
    const ahora = new Date();
    const diff = ahora - nacimiento;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("tiempo").innerText =
        `Han pasado ${dias} días juntos 💖`;
}
setInterval(actualizarTiempo, 1000);

// CORAZONES CANVAS
const canvas = document.getElementById("corazonesCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let corazones = [];

for (let i = 0; i < 50; i++) {
    corazones.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 5 + 2,
        speed: Math.random() * 2 + 1
    });
}

function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    corazones.forEach(c => {
        ctx.fillStyle = "pink";
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.size, 0, Math.PI * 2);
        ctx.fill();

        c.y -= c.speed;
        if (c.y < 0) c.y = canvas.height;
    });

    requestAnimationFrame(dibujar);
}

dibujar();

function abrirCarta() {
    document.getElementById("sobre").classList.add("activo");
}

// 🎠 GALERÍA
const galeria = document.getElementById("galeria");

document.querySelector(".next").onclick = () => {
    galeria.scrollLeft += 200;
};

document.querySelector(".prev").onclick = () => {
    galeria.scrollLeft -= 200;
};

// 🌸 PÉTALOS
setInterval(() => {
    const p = document.createElement("div");
    p.className = "petalo";

    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = (Math.random() * 3 + 4) + "s";

    document.body.appendChild(p);

    setTimeout(() => p.remove(), 7000);
}, 300);

// 💎 BRILLO MOUSE
document.addEventListener("mousemove", e => {
    const glow = document.createElement("div");

    glow.style.position = "fixed";
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
    glow.style.width = "8px";
    glow.style.height = "8px";
    glow.style.background = "rgba(255,255,255,0.5)";
    glow.style.borderRadius = "50%";
    glow.style.pointerEvents = "none";

    document.body.appendChild(glow);

    setTimeout(() => glow.remove(), 200);
});