// 🎬 TRANSICIÓN
document.getElementById("entrarBtn").onclick = () => {
    document.body.style.opacity = "0";
    setTimeout(() => {
        window.location.href = "sorpresa.html";
    }, 600);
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

    glow.style.position = "absolute";
    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";
    glow.style.width = "10px";
    glow.style.height = "10px";
    glow.style.background = "rgba(255,255,255,0.5)";
    glow.style.borderRadius = "50%";
    glow.style.pointerEvents = "none";

    document.body.appendChild(glow);

    setTimeout(() => glow.remove(), 300);
});