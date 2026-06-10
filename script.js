const URL_PLANILHA =
    "https://script.google.com/macros/s/AKfycbzaZ9pz-DV-iiYa3ZGywyUCV62fnN6L2afKFwYHl575GJpwGzZNDZvIXuNTkVo2cWjZ/exec";

// ============================
// ELEMENTOS
// ============================

const welcomeScreen = document.getElementById("welcomeScreen");
const restaurantScreen = document.getElementById("restaurantScreen");
const movieScreen = document.getElementById("movieScreen");
const ticketScreen = document.getElementById("ticketScreen");

const acceptBtn = document.getElementById("acceptBtn");
const finishBtn = document.getElementById("finishBtn");

const restaurantBtns =
    document.querySelectorAll(".restaurant-btn");

const runawayBtn =
    document.getElementById("runawayBtn");

const movieInput =
    document.getElementById("movieInput");

const ticketRestaurant =
    document.getElementById("ticketRestaurant");

const ticketMovie =
    document.getElementById("ticketMovie");

const downloadTicketBtn =
    document.getElementById("downloadTicketBtn");

const finalTicket =
    document.getElementById("finalTicket");

// ============================
// VARIÁVEIS
// ============================

let restauranteEscolhido = "";
let filmeEscolhido = "";

// ============================
// FUNÇÕES
// ============================

function trocarTela(atual, proxima) {
    atual.classList.remove("active");
    proxima.classList.add("active");
}

// ============================
// TELA 1 -> TELA 2
// ============================

acceptBtn.addEventListener("click", () => {
    trocarTela(
        welcomeScreen,
        restaurantScreen
    );
});

// ============================
// ESCOLHA RESTAURANTE
// ============================

restaurantBtns.forEach(btn => {

    if (btn.id === "runawayBtn") return;

    btn.addEventListener("click", () => {

        restauranteEscolhido =
            btn.innerText.trim();

        trocarTela(
            restaurantScreen,
            movieScreen
        );

    });

});

// ============================
// BOTÃO FUGITIVO PC
// ============================

function moverBotao() {

    const container =
        document.querySelector(".options-container");

    const botoes =
        Array.from(
            container.children
        );

    const posicaoAtual =
        botoes.indexOf(runawayBtn);

    let novaPosicao =
        Math.floor(
            Math.random() *
            botoes.length
        );

    while (
        novaPosicao === posicaoAtual
    ) {
        novaPosicao =
            Math.floor(
                Math.random() *
                botoes.length
            );
    }

    if (
        novaPosicao >
        posicaoAtual
    ) {
        container.insertBefore(
            runawayBtn,
            botoes[novaPosicao].nextSibling
        );
    } else {
        container.insertBefore(
            runawayBtn,
            botoes[novaPosicao]
        );
    }

}

// Mouse PC

runawayBtn.addEventListener(
    "mouseenter",
    moverBotao
);

// Touch Celular

runawayBtn.addEventListener(
    "touchstart",
    function(e) {
        e.preventDefault();
        moverBotao();
    }
);

// ============================
// FINALIZAR
// ============================

finishBtn.addEventListener("click", async() => {

    filmeEscolhido =
        movieInput.value.trim();

    if (filmeEscolhido === "") {

        alert("Digite o nome do filme ❤️");
        return;

    }

    ticketRestaurant.textContent =
        restauranteEscolhido;

    ticketMovie.textContent =
        filmeEscolhido;

    try {

        await fetch(URL_PLANILHA, {

            method: "POST",

            mode: "no-cors",

            body: JSON.stringify({

                restaurante: restauranteEscolhido,

                filme: filmeEscolhido

            })

        });

        console.log("Resposta enviada!");

    } catch (erro) {

        console.error(
            "Erro ao enviar:",
            erro
        );

    }

    trocarTela(
        movieScreen,
        ticketScreen
    );
    setTimeout(() => {

        finalTicket.classList.add(
            "ticket-animation"
        );

    }, 100);
});


// ============================
// BAIXAR TICKET
// ============================

downloadTicketBtn.addEventListener(
    "click",
    () => {

        html2canvas(finalTicket, {

            backgroundColor: null,
            scale: 3

        }).then(canvas => {

            const link =
                document.createElement("a");

            link.download =
                "ticket-cinema-namorados.png";

            link.href =
                canvas.toDataURL(
                    "image/png"
                );

            link.click();

        });

    }
);

// ============================
// EFEITO CORAÇÕES
// ============================

function criarCoracao() {

    const heart =
        document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position =
        "fixed";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom =
        "-20px";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.pointerEvents =
        "none";

    heart.style.zIndex =
        "999";

    document.body.appendChild(
        heart
    );

    let pos = -20;

    const intervalo =
        setInterval(() => {

            pos += 2;

            heart.style.bottom =
                pos + "px";

            heart.style.opacity =
                1 - pos / 900;

            if (pos > 900) {

                clearInterval(
                    intervalo
                );

                heart.remove();

            }

        }, 20);

}

setInterval(
    criarCoracao,
    2500
);