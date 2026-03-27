function mostrarAmor() {
    const mensagem = document.getElementById("mensagem-amor");
    const carta = document.getElementById("carta");

    mensagem.style.display = "block";

    // Mostrar carta
    carta.classList.remove("hidden");

    // Ativar animação depois de aparecer
    setTimeout(() => {
        carta.querySelector(".envelope").classList.add("abrir");
    }, 300);

    // Corações
    for (let i = 0; i < 25; i++) {
        criarCoracao();
    }
}