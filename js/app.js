const tablero = document.getElementById("tablero");
const movimientosTexto = document.getElementById("movimientos");
const tiempoTexto = document.getElementById("tiempo");

let emojis = [
    "🐍","🐍",
    "🎮","🎮",
    "⚽","⚽",
    "🚀","🚀",
    "🔥","🔥",
    "💎","💎",
    "🎯","🎯",
    "⚡","⚡",
    "👑","👑",
    "🦈","🦈",
    "🎵","🎵",
    "🚗","🚗"
];

let primeraCarta = null;
let segundaCarta = null;
let bloqueo = false;
let movimientos = 0;
let parejas = 0;
let tiempo = 0;
let cronometro;

function iniciarJuego(){

    tablero.innerHTML = "";

    emojis.sort(() => Math.random() - 0.5);

    primeraCarta = null;
    segundaCarta = null;
    bloqueo = false;
    movimientos = 0;
    parejas = 0;
    tiempo = 0;

    movimientosTexto.textContent = "Movimientos: 0";
    tiempoTexto.textContent = "Tiempo: 0s";

    clearInterval(cronometro);

    cronometro = setInterval(() => {
        tiempo++;
        tiempoTexto.textContent = `Tiempo: ${tiempo}s`;
    },1000);

    emojis.forEach(emoji => {

        const carta = document.createElement("div");

        carta.classList.add("carta");
        carta.dataset.valor = emoji;
        carta.textContent = emoji;

        carta.addEventListener("click", () => {

            if(
                bloqueo ||
                carta.classList.contains("volteada") ||
                carta.classList.contains("acertada")
            ){
                return;
            }

            carta.classList.add("volteada");

            if(!primeraCarta){
                primeraCarta = carta;
                return;
            }

            segundaCarta = carta;

            movimientos++;
            movimientosTexto.textContent =
            `Movimientos: ${movimientos}`;

            if(
                primeraCarta.dataset.valor ===
                segundaCarta.dataset.valor
            ){

                primeraCarta.classList.add("acertada");
                segundaCarta.classList.add("acertada");

                parejas++;

                primeraCarta = null;
                segundaCarta = null;

                if(parejas === 12){

                    clearInterval(cronometro);

                    setTimeout(() => {

                        alert(
`🏆 ¡GANASTE!

⏱ Tiempo: ${tiempo} segundos
🎯 Movimientos: ${movimientos}`
                        );

                    },500);
                }

            }else{

                bloqueo = true;

                setTimeout(() => {

                    primeraCarta.classList.remove("volteada");
                    segundaCarta.classList.remove("volteada");

                    primeraCarta = null;
                    segundaCarta = null;
                    bloqueo = false;

                },900);

            }

        });

        tablero.appendChild(carta);

    });

}

function reiniciarJuego(){
    iniciarJuego();
}

iniciarJuego();
