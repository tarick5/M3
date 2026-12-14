const paleta = document.querySelector('#paleta');
const gerar = document.querySelector('#gerar');
const destaque = document.querySelector('#destaque');
const corSelecionada = document.querySelector('#cor-selecionada');

function criarCor() {
    const componente = () => Math.floor(Math.random() * 156 + 45).toString(16).padStart(2, '0');
    return `#${componente()}${componente()}${componente()}`.toUpperCase();
}

function contraste(hexadecimal) {
    const valores = hexadecimal.slice(1).match(/.{2}/g).map((parte) => Number.parseInt(parte, 16));
    const luminosidade = (valores[0] * 299 + valores[1] * 587 + valores[2] * 114) / 1000;
    return luminosidade > 155 ? '#172033' : '#FFFFFF';
}

function selecionarCor(cor) {
    destaque.style.background = cor;
    destaque.style.color = contraste(cor);
    corSelecionada.textContent = cor;
}

function gerarPaleta() {
    paleta.replaceChildren();
    const cores = Array.from({ length: 6 }, criarCor);

    cores.forEach((cor) => {
        const botao = document.createElement('button');
        botao.type = 'button';
        botao.className = 'cor';
        botao.style.background = cor;
        botao.style.color = contraste(cor);
        botao.innerHTML = `<span>${cor}</span>`;
        botao.addEventListener('click', () => selecionarCor(cor));
        paleta.append(botao);
    });

    selecionarCor(cores[0]);
}

gerar.addEventListener('click', gerarPaleta);
gerarPaleta();
