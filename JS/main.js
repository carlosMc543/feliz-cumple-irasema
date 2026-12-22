// =====================================================================
//  PERSONALIZA AQUÍ: cambia los textos y la página se actualiza sola.
// =====================================================================
const CONFIG = {
    nombre: "Irasema Maribel.",
    fecha: "24 de diciembre",
    // Solo letras A-Z, números y espacios (se traduce a código morse)
    mensajeMorse: "FELIZ CUMPLE",
    libros: [
        { titulo: "Año I",       color: "#5c1a1a", alto: 230,  mensaje: "Entre tantos momentos, hay recuerdos que quisiera guardar para siempre. Esta fotografía es uno de ellos. No sé si tú lo recuerdes de la misma manera, pero yo recuerdo lo bonito que fue tenerte a mi lado. A veces, los momentos más sencillos terminan convirtiéndose en los más especiales.",  imagen: "Img/recuerdo.jpeg" },
        { titulo: "Lumos",       color: "#1d2a4d", alto: 205, mensaje: "Que nunca te falte luz, incluso en los días más oscuros.", imagen: "Img/recuerdo2.jpeg"},
        { titulo: "Gargantua",   color: "#2b2b33", alto: 245, mensaje: "Hay personas cuya gravedad cambia el tiempo de quienes las conocen. Tú eres una de ellas.",imagen: "Img/recuerdo3.jpeg" },
        { titulo: "STAY",        color: "#3d2a14", alto: 215, mensaje: "Gracias por todo lo que fuiste y sigues siendo. Te deseo un año lleno de cosas buenas.", imagen: "Img/recuerdo5.jpeg",cayendo: true },
        { titulo: "Siempre",     color: "#1e3b2c", alto: 235, mensaje: "No sé cuántas vueltas dará la vida ni qué caminos nos esperan. Pero si algo tengo claro, es que me alegra haberte encontrado. Admiro la persona que eres, todo lo que has conseguido y todo lo que todavía te espera. No quiero apresurar el tiempo ni pedirle respuestas al futuro. Solo deseo que nunca pierdas esa luz que te hace tan especial, que sigas persiguiendo tus sueños y que la vida te sorprenda con cosas maravillosas. Y si algún día miras hacia atrás y recuerdas nuestra historia, espero que puedas hacerlo con una sonrisa, recordando que hubo alguien que fue muy feliz de coincidir contigo.",imagen:"Img/recuerdo4.jpeg"},
        { titulo: "Endurance",   color: "#3a2a4a", alto: 200, mensaje: "Que este nuevo año te lleve a planetas que todavía no imaginas." ,imagen: "Img/recuerdo6.jpeg"},
    ],
    mensajeFinal: "Que este año encuentres tu propio planeta habitable, que cada día tenga un poco de magia y que nunca dejes de mirar las estrellas. Feliz cumpleaños.",
    secretoSnitch: {
        titulo: "¡Atrapaste la snitch!",
        mensaje: "Hay cosas que no siempre encuentro la manera de decirte, y quizá esta sea una de ellas.\n\nNo sé qué nos espera más adelante, pero quiero que sepas que me alegra mucho que nuestros caminos se hayan cruzado. Si algo deseo para ti, es que nunca te falten razones para sonreír, que cumplas cada uno de tus sueños y que jamás dejes de creer en ti.\n\nGracias por los momentos, las sonrisas, las conversaciones y todos esos pequeños recuerdos que, sin saberlo, terminaron significando tanto para mí.\n\nNo tengo una gran promesa que hacerte ni una respuesta para todo. Solo quería dejarte aquí un pedacito de lo que siento, escondido entre estas páginas, para que lo encontraras cuando menos lo esperaras.\n\nFeliz cumpleaños, Irasema. ❤️"
    },
};
// =====================================================================

const $ = (sel) => document.querySelector(sel);
const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Textos desde CONFIG ----------
$("#intro-nombre").textContent = CONFIG.nombre;
$("#hero-nombre").textContent = CONFIG.nombre;
$("#hero-fecha").textContent = CONFIG.fecha;
$("#mensaje-final").textContent = CONFIG.mensajeFinal;

// ---------- Modal ----------
const modal = $("#modal");
function abrirModal(titulo, texto, imagen) {
    $("#modal-titulo").textContent = titulo;
    $("#modal-texto").textContent = texto;
    const img = $("#modal-imagen");
    if (imagen) {
        img.src = imagen;
        img.classList.remove("oculto");
    } else {
        img.removeAttribute("src");
        img.classList.add("oculto");
    }
    modal.showModal();
}
$("#modal-cerrar").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

// ---------- Música ----------
const musica = $("#musica");
const btnMusica = $("#btn-musica");
let musicaDisponible = true;

musica.addEventListener("error", () => {
    musicaDisponible = false;
    btnMusica.classList.add("oculto");
    console.warn("No se encontró Audio/cornfield-chase.mp3");
});

function iniciarMusica() {
    if (!musicaDisponible) return;
    musica.volume = 0;
    musica.play().then(() => {
        btnMusica.classList.remove("oculto");
        btnMusica.classList.add("sonando");
        // Fade in suave
        const fade = setInterval(() => {
            musica.volume = Math.min(0.7, musica.volume + 0.02);
            if (musica.volume >= 0.7) clearInterval(fade);
        }, 120);
    }).catch(() => {});
}

btnMusica.addEventListener("click", () => {
    if (musica.paused) {
        musica.play();
        btnMusica.classList.replace("pausado", "sonando");
        btnMusica.setAttribute("aria-label", "Pausar música");
    } else {
        musica.pause();
        btnMusica.classList.replace("sonando", "pausado");
        btnMusica.setAttribute("aria-label", "Reproducir música");
    }
});

// ---------- Intro: abrir la carta ----------
$("#sobre").addEventListener("click", () => {
    const sobre = $("#sobre");
    if (sobre.classList.contains("abierto")) return;
    sobre.classList.add("abierto");
    iniciarMusica();
    explosion(window.innerWidth / 2, window.innerHeight / 2, 60);

    setTimeout(() => {
        $("#intro").classList.add("saliendo");
        $("#contenido").classList.remove("oculto");
        window.scrollTo(0, 0);
        iniciarSnitch();
    }, 900);
    setTimeout(() => $("#intro").remove(), 2200);
});

// ---------- Aparición al hacer scroll ----------
const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
        if (e.isIntersecting) {
            e.target.classList.add("visible");
            if (e.target.classList.contains("morse-sec")) reproducirMorse();
        }
    });
}, { threshold: 0.35 });
document.querySelectorAll(".reveal").forEach((el) => observador.observe(el));

// ---------- Estantería ----------
const estanteria = $("#estanteria");
CONFIG.libros.forEach((libro) => {
    const btn = document.createElement("button");
    btn.className = "libro" + (libro.cayendo ? " cayendo" : "");
    btn.textContent = libro.titulo;
    btn.style.background = `linear-gradient(90deg, ${libro.color}, ${libro.color}cc 60%, ${libro.color})`;
    btn.style.height = libro.alto + "px";
    btn.addEventListener("click", () => {
        btn.classList.add("leido");
        abrirModal(libro.titulo, libro.mensaje, libro.imagen);
    });
    estanteria.appendChild(btn);
});

// ---------- Morse (el reloj de Murph) ----------
const MORSE = {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..",
    J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.",
    S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
    0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....",
    6: "-....", 7: "--...", 8: "---..", 9: "----.",
};
const UNIDAD = 170;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
let morseIniciado = false;

async function reproducirMorse() {
    if (morseIniciado) return;
    morseIniciado = true;

    const luz = $("#morse-luz");
    const aguja = $("#morse-aguja");
    const codigo = $("#morse-codigo");
    const texto = $("#morse-texto");
    let angulo = 0;

    await esperar(800);
    for (const letra of CONFIG.mensajeMorse.toUpperCase()) {
        if (letra === " ") {
            texto.textContent += " ";
            codigo.textContent += "  /  ";
            await esperar(UNIDAD * 7);
            continue;
        }
        const simbolos = MORSE[letra];
        if (!simbolos) continue;
        for (const s of simbolos) {
            luz.classList.add("on");
            angulo += s === "." ? 6 : 18;
            aguja.style.transform = `translateX(-50%) rotate(${angulo}deg)`;
            codigo.textContent += s === "." ? "·" : "–";
            await esperar(UNIDAD * (s === "." ? 1 : 3));
            luz.classList.remove("on");
            await esperar(UNIDAD);
        }
        codigo.textContent += " ";
        texto.textContent += letra;
        await esperar(UNIDAD * 3);
    }
    const r = texto.getBoundingClientRect();
    explosion(r.left + r.width / 2, r.top + r.height / 2, 40);
}

// ---------- Pastel: Nox ----------
$("#nox").addEventListener("click", (e) => {
    $(".pastel").classList.add("apagado");
    e.currentTarget.classList.add("oculto");
    $("#final").classList.remove("oculto");
    const r = $(".pastel").getBoundingClientRect();
    explosion(r.left + r.width / 2, r.top + 40, 160);
    setTimeout(() => explosion(window.innerWidth * 0.25, window.innerHeight * 0.4, 80), 400);
    setTimeout(() => explosion(window.innerWidth * 0.75, window.innerHeight * 0.4, 80), 700);
});

// ---------- Snitch dorada ----------
const snitch = $("#snitch");
let snitchAtrapada = false;

function volarSnitch() {
    if (snitchAtrapada || reducirMovimiento) return;
    const w = window.innerWidth, h = window.innerHeight;
    const puntos = [];
    const desdeIzq = Math.random() > 0.5;
    puntos.push({ x: desdeIzq ? -80 : w + 10, y: h * (0.2 + Math.random() * 0.5) });
    for (let i = 0; i < 4; i++) {
        puntos.push({ x: w * (0.1 + Math.random() * 0.8), y: h * (0.1 + Math.random() * 0.75) });
    }
    puntos.push({ x: desdeIzq ? w + 10 : -80, y: h * Math.random() * 0.8 });

    snitch.classList.remove("oculto");
    const vuelo = snitch.animate(
        puntos.map((p) => ({ transform: `translate(${p.x}px, ${p.y}px)` })),
        { duration: 16000, easing: "ease-in-out" }
    );
    vuelo.onfinish = () => {
        snitch.classList.add("oculto");
        setTimeout(volarSnitch, 18000 + Math.random() * 12000);
    };
}

function iniciarSnitch() {
    setTimeout(volarSnitch, 9000);
}

snitch.addEventListener("click", (e) => {
    snitchAtrapada = true;
    snitch.getAnimations().forEach((a) => a.cancel());
    snitch.classList.add("oculto");
    explosion(e.clientX, e.clientY, 70);
    abrirModal(CONFIG.secretoSnitch.titulo, CONFIG.secretoSnitch.mensaje);
});

// ---------- Fondo de estrellas ----------
const cStars = $("#stars");
const ctxS = cStars.getContext("2d");
const cFx = $("#fx");
const ctxF = cFx.getContext("2d");
let estrellas = [];
let fugaz = null;
let dpr = 1;

function redimensionar() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    [cStars, cFx].forEach((c) => {
        c.width = innerWidth * dpr;
        c.height = innerHeight * dpr;
    });
    ctxS.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctxF.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cantidad = Math.floor((innerWidth * innerHeight) / 2600);
    estrellas = Array.from({ length: cantidad }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.3 + 0.2,
        fase: Math.random() * Math.PI * 2,
        vel: 0.5 + Math.random() * 1.5,
        prof: Math.random(),
        calida: Math.random() < 0.15,
    }));
}
window.addEventListener("resize", redimensionar);
redimensionar();

function dibujarEstrellas(t) {
    ctxS.clearRect(0, 0, innerWidth, innerHeight);

    // Nebulosa tenue
    const g = ctxS.createRadialGradient(innerWidth * 0.7, innerHeight * 0.3, 0, innerWidth * 0.7, innerHeight * 0.3, innerWidth * 0.6);
    g.addColorStop(0, "rgba(60, 40, 90, 0.18)");
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctxS.fillStyle = g;
    ctxS.fillRect(0, 0, innerWidth, innerHeight);

    const desplaz = window.scrollY;
    for (const s of estrellas) {
        const brillo = 0.45 + 0.55 * Math.sin(t * 0.001 * s.vel + s.fase);
        const y = (s.y - desplaz * s.prof * 0.15 + innerHeight * 10) % innerHeight;
        ctxS.globalAlpha = Math.max(0.1, brillo);
        ctxS.fillStyle = s.calida ? "#ffd9a0" : "#dfe6ff";
        ctxS.beginPath();
        ctxS.arc(s.x, y, s.r, 0, Math.PI * 2);
        ctxS.fill();
    }
    ctxS.globalAlpha = 1;

    // Estrella fugaz ocasional
    if (!fugaz && Math.random() < 0.003) {
        fugaz = { x: Math.random() * innerWidth, y: Math.random() * innerHeight * 0.4, vida: 1 };
    }
    if (fugaz) {
        const largo = 120;
        const grad = ctxS.createLinearGradient(fugaz.x, fugaz.y, fugaz.x - largo, fugaz.y - largo * 0.4);
        grad.addColorStop(0, `rgba(255,255,255,${fugaz.vida})`);
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctxS.strokeStyle = grad;
        ctxS.lineWidth = 1.5;
        ctxS.beginPath();
        ctxS.moveTo(fugaz.x, fugaz.y);
        ctxS.lineTo(fugaz.x - largo, fugaz.y - largo * 0.4);
        ctxS.stroke();
        fugaz.x += 9;
        fugaz.y += 3.6;
        fugaz.vida -= 0.02;
        if (fugaz.vida <= 0) fugaz = null;
    }
}

// ---------- Partículas: varita + confeti de estrellas ----------
let particulas = [];
const COLORES = ["#f3dca4", "#d9b46a", "#ffffff", "#ff9a3c", "#ffe9c4"];

function chispa(x, y, fuerza = 1) {
    const ang = Math.random() * Math.PI * 2;
    const v = (Math.random() * 2 + 0.5) * fuerza;
    particulas.push({
        x, y,
        vx: Math.cos(ang) * v,
        vy: Math.sin(ang) * v - (fuerza > 1 ? 2 : 0.3),
        vida: 1,
        decae: 0.012 + Math.random() * 0.02,
        r: Math.random() * 2.5 + 1,
        color: COLORES[(Math.random() * COLORES.length) | 0],
        estrella: fuerza > 1 && Math.random() < 0.6,
        giro: Math.random() * Math.PI,
    });
}

function explosion(x, y, n) {
    if (reducirMovimiento) return;
    for (let i = 0; i < n; i++) chispa(x, y, 3 + Math.random() * 3);
}

let ultimoPuntero = 0;
window.addEventListener("pointermove", (e) => {
    if (reducirMovimiento) return;
    const ahora = performance.now();
    if (ahora - ultimoPuntero < 16) return;
    ultimoPuntero = ahora;
    for (let i = 0; i < 2; i++) chispa(e.clientX, e.clientY, 0.6);
});

function dibujarEstrella(ctx, x, y, r, giro) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
        const radio = i % 2 === 0 ? r : r * 0.45;
        const a = giro + (i * Math.PI) / 5;
        ctx.lineTo(x + Math.cos(a) * radio, y + Math.sin(a) * radio);
    }
    ctx.closePath();
    ctx.fill();
}

function dibujarParticulas() {
    ctxF.clearRect(0, 0, innerWidth, innerHeight);
    particulas = particulas.filter((p) => p.vida > 0);
    for (const p of particulas) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05;
        p.vx *= 0.98;
        p.vida -= p.decae;
        p.giro += 0.05;
        ctxF.globalAlpha = Math.max(0, p.vida);
        ctxF.fillStyle = p.color;
        ctxF.shadowColor = p.color;
        ctxF.shadowBlur = 8;
        if (p.estrella) {
            dibujarEstrella(ctxF, p.x, p.y, p.r * 2.2, p.giro);
        } else {
            ctxF.beginPath();
            ctxF.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctxF.fill();
        }
    }
    ctxF.globalAlpha = 1;
    ctxF.shadowBlur = 0;
}

function animar(t) {
    dibujarEstrellas(t);
    dibujarParticulas();
    requestAnimationFrame(animar);
}
requestAnimationFrame(animar);
