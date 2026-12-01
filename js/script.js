const musica = document.getElementById("musica");

function iniciarMusica() {

    if (musica.paused) {

        musica.play()
            .catch(() => {
            });

    }

}

document.addEventListener(
    "click",
    iniciarMusica,
    { once: true }
);

document.addEventListener(
    "touchstart",
    iniciarMusica,
    { once: true }
);

document.addEventListener(
    "scroll",
    iniciarMusica,
    { once: true, passive: true }
);


window.addEventListener("load", function () {

    iniciarMusica();

});

const imagenInvitacion = document.querySelector(".invitacion-imagen");

const zonasClicables = [
    {
        nombre: "ubicacion",
        top: 84.2,
        left: 39,
        width: 22,
        height: 3.6,
        url: "https://maps.app.goo.gl/RxhTFU9EkgkWLBkCA"
    },
    {
        nombre: "confirmar",
        top: 90.5,
        left: 39,
        width: 22,
        height: 3.8,
        url: "https://wa.me/573148270668?text=%C2%A1Hola!%20Confirmo%20mi%20asistencia%20a%20tus%2015%20a%C3%B1os.%0A%0ASer%C3%A1%20un%20placer%20acompa%C3%B1arte%20en%20esta%20noche%20tan%20especial.%20%C2%A1Nos%20vemos%20para%20celebrar%20juntos!"
    }
];


imagenInvitacion.addEventListener("click", function (e) {

    const rect = imagenInvitacion.getBoundingClientRect();

    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;

    for (const zona of zonasClicables) {

        if (
            xPct >= zona.left &&
            xPct <= zona.left + zona.width &&
            yPct >= zona.top &&
            yPct <= zona.top + zona.height
        ) {

            const enlace = document.createElement("a");

            enlace.href = zona.url;
            enlace.target = "_blank";
            enlace.rel = "noopener noreferrer";

            document.body.appendChild(enlace);
            enlace.click();
            enlace.remove();

            return;
        }
    }

});

const sobre = document.getElementById("sobre");

sobre.addEventListener("click", function () {

    if (musica) {
        musica.play().catch(() => {});
    }

    sobre.classList.add("abrir");

    if (typeof confetti === "function") {
        confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 }
        });
    }

    setTimeout(() => {
        sobre.style.display = "none";
        imagenInvitacion.classList.add("mostrar");
    }, 800);

});