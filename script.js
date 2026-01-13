// 1. Fecha del cumpleaños
const fechaCumple = new Date("2026-01-21T00:00:00");

// 2. Tus mensajes
let mensajes = [
  "Dale Otra vez uwu",
  "UNA VEZ MASH",
  "ota ",
  "Weño ya la ultima",
  "Oki ahora chi",
  "Me gustas mucho :3",
  "⡞⠳⣄Eres super guapo mi papucho⣀⣠⠞✿⢷ ֹ۪",
  "Me hace mui feliz estar contigo amorcito ❤️",
  "🌸 Gracias por nuestros 3 añitos juntos 🌸",
  "ai loviu 𓀐𓂸 "
];

let i = 0;

function cambiar() {
    const cancion = document.getElementById("musica");
    cancion.play();

    // Si aún no hemos llegado al final de los mensajes
    if (i < mensajes.length) {
        document.getElementById("mensaje").innerText = mensajes[i];
        
        // Tu lluvia de 50 corazones
        for (let j = 0; j < 50; j++) {
            setTimeout(() => {
                const corazon = document.createElement('div');
                corazon.classList.add('corazon');
                corazon.innerText = '❤️';
                corazon.style.left = Math.random() * 100 + "vw";
                corazon.style.fontSize = Math.random() * (30 - 15) + 15 + "px";
                document.body.appendChild(corazon);
                setTimeout(() => {
                    corazon.remove();
                }, 4000);
            }, j * 100);
        }

        i++; 

    } else {
        // --- SORPRESA FINAL ---
        document.getElementById("mensaje").style.display = "none";
        
        // OJO: Aquí ocultamos el botón y el h1 para que no estorben a la foto
        document.querySelector("h1").style.display = "none";
        document.querySelector(".botones").style.display = "none";

        const finalSorpresa = document.getElementById("final-sorpresa");
        finalSorpresa.style.display = "flex";

        const intervalo = setInterval(() => {
            const ahora = new Date().getTime();
            const distancia = fechaCumple.getTime() - ahora;

            const dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
            const horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
            const segundos = Math.floor((distancia % (1000 * 60)) / 1000);

            document.getElementById("countdown").innerHTML = `
                <p style="font-size: 25px; margin-bottom: 15px;">Esto falta para los 19 años de mi piojito:</p>
                <span style="font-size: 45px;">${dias}d ${horas}h ${minutos}m ${segundos}s</span>
            `;

            if (distancia < 0) {
                clearInterval(intervalo);
                document.getElementById("countdown").innerHTML = "¡FELIZ CUMPLEAÑOS PIOJITO! 🎉";
            }
        }, 1000);
    }
}