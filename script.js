const botao = document.getElementById("btnMensagem");

botao.addEventListener("click", () => {
    alert(
        "O Agro Forte utiliza tecnologia, sustentabilidade e preservação ambiental para construir um futuro melhor!"
    );
});

let contador = 0;
const numero = document.getElementById("numero");

const animarContador = () => {
    const intervalo = setInterval(() => {
        contador += 25;
        numero.textContent = contador.toLocaleString();

        if (contador >= 10000) {
            clearInterval(intervalo);
        }
    }, 10);
};

animarContador();