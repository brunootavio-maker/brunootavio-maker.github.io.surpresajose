// ELEMENTOS
const intro = document.getElementById("intro");
const surpresa = document.getElementById("surpresa");

const sim = document.getElementById("sim");
const nao = document.getElementById("nao");

const modal = document.getElementById("modal");
const fecharModal = document.getElementById("fecharModal");
const modalTexto = document.getElementById("modalTexto");

const musica1 = document.getElementById("musica1");
const musica2 = document.getElementById("musica2");

// CONTROLE DA TROCA DE MÚSICA
let trocouMusica = false;

// INICIAR SURPRESA
function iniciarSurpresa() {

    intro.style.display = "none";
    surpresa.style.display = "block";

    musica1.volume = 0.7;
    musica1.play().catch(() => {});

    // leva para o topo
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// BOTÃO SIM
sim.addEventListener("click", () => {

    modalTexto.innerHTML =
        "Ainda bem, você não tinha escolha mesmo 😌";

    modal.style.display = "flex";
});

// BOTÃO NÃO
nao.addEventListener("click", () => {

    modalTexto.innerHTML =
        "Você não tem escolha 😌";

    modal.style.display = "flex";
});

// FECHAR MODAL
fecharModal.addEventListener("click", () => {

    modal.style.display = "none";

    iniciarSurpresa();
});

// BOTÃO NÃO FOGE DO MOUSE
nao.addEventListener("mouseenter", () => {

    const larguraTela = window.innerWidth;
    const alturaTela = window.innerHeight;

    const novaPosicaoX =
        Math.random() * (larguraTela - 150);

    const novaPosicaoY =
        Math.random() * (alturaTela - 100);

    nao.style.position = "fixed";
    nao.style.left = `${novaPosicaoX}px`;
    nao.style.top = `${novaPosicaoY}px`;
});

// TROCA DE MÚSICA NO FINAL
window.addEventListener("scroll", () => {

    const scrollAtual = window.scrollY;

    const alturaMaxima =
        document.documentElement.scrollHeight -
        window.innerHeight;

    if (
        scrollAtual >= alturaMaxima - 100 &&
        !trocouMusica
    ) {

        trocouMusica = true;

        musica1.pause();
        musica1.currentTime = 0;

        musica2.volume = 0.7;

        musica2.play().catch(() => {});
    }
});

// ANIMAÇÃO DOS CARDS
const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

document.querySelectorAll(".card").forEach(card => {
    observer.observe(card);
});