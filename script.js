const converterBtn =
    document.getElementById("converter");

const trocarBtn =
    document.getElementById("trocar");

const moedas = {

    BRL: {
        nome: "Real Brasileiro",
        imagem: "./img/1.png"
    },

    USD: {
        nome: "Dólar Americano",
        imagem: "./img/4.png"
    },

    EUR: {
        nome: "Euro",
        imagem: "./img/euro.jpg"
    },

    GBP: {
        nome: "Libra Esterlina",
        imagem: "./img/libra.png"
    },

    JPY: {
        nome: "Iene Japonês",
        imagem: "./img/Yen.jpg"
    }

};

const taxas = {

    BRL: 1,
    USD: 5.40,
    EUR: 6.30,
    GBP: 7.40,
    JPY: 0.037

};

function formatar(valor, moeda) {

    return new Intl.NumberFormat(
        "pt-BR",
        {
            style: "currency",
            currency: moeda
        }
    ).format(valor);

}

function atualizarMoedas() {

    const moedaDe =
        document.getElementById("moeda-de").value;

    const moedaPara =
        document.getElementById("moeda-para").value;

    document.getElementById(
        "img-moeda-de"
    ).src = moedas[moedaDe].imagem;

    document.getElementById(
        "nome-moeda-de"
    ).innerHTML = moedas[moedaDe].nome;

    document.getElementById(
        "img-moeda-para"
    ).src = moedas[moedaPara].imagem;

    document.getElementById(
        "nome-moeda-para"
    ).innerHTML = moedas[moedaPara].nome;
}

function converter() {

    const valor =
        Number(
            document.getElementById("valor").value
        );

    if (!valor) {

        alert("Digite um valor");

        return;
    }

    const moedaDe =
        document.getElementById("moeda-de").value;

    const moedaPara =
        document.getElementById("moeda-para").value;

    const valorEmReal =
        valor * taxas[moedaDe];

    const resultado =
        valorEmReal / taxas[moedaPara];

    document.getElementById(
        "valor-moeda-de"
    ).innerHTML =
        formatar(valor, moedaDe);

    const destino =
        document.getElementById(
            "valor-moeda-para"
        );

    destino.innerHTML =
        formatar(resultado, moedaPara);

    destino.classList.add("animar");

    setTimeout(() => {

        destino.classList.remove(
            "animar"
        );

    }, 400);

}

trocarBtn.addEventListener(
    "click",
    () => {

        const de =
            document.getElementById("moeda-de");

        const para =
            document.getElementById("moeda-para");

        const temp = de.value;

        de.value = para.value;

        para.value = temp;

        atualizarMoedas();

        converter();

    }
);

document
    .getElementById("moeda-de")
    .addEventListener(
        "change",
        atualizarMoedas
    );

document
    .getElementById("moeda-para")
    .addEventListener(
        "change",
        atualizarMoedas
    );

converterBtn.addEventListener(
    "click",
    converter
);

atualizarMoedas();