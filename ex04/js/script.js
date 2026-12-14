const formulario = document.querySelector('#formulario');
const descricao = document.querySelector('#descricao');
const valor = document.querySelector('#valor');
const lista = document.querySelector('#lista');
const totalElemento = document.querySelector('#total');
const contador = document.querySelector('#contador');
const vazio = document.querySelector('#vazio');
const erro = document.querySelector('#erro');
let despesas = [];

const formatoEuro = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' });

function atualizarResumo() {
    const total = despesas.reduce((soma, despesa) => soma + despesa.valor, 0);
    totalElemento.textContent = formatoEuro.format(total);
    contador.textContent = `${despesas.length} ${despesas.length === 1 ? 'despesa' : 'despesas'}`;
    vazio.hidden = despesas.length !== 0;
}

function mostrarDespesas() {
    lista.replaceChildren();

    despesas.forEach((despesa) => {
        const item = document.createElement('li');
        item.className = 'despesa';
        item.innerHTML = `<span></span><strong>${formatoEuro.format(despesa.valor)}</strong><button type="button" data-id="${despesa.id}">Remover</button>`;
        item.querySelector('span').textContent = despesa.descricao;
        lista.append(item);
    });

    atualizarResumo();
}

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const texto = descricao.value.trim();
    const numero = Number(valor.value);

    if (texto.length < 2 || !Number.isFinite(numero) || numero <= 0) {
        erro.textContent = 'Indica uma descrição e um valor superior a zero.';
        return;
    }

    despesas = [...despesas, { id: Date.now(), descricao: texto, valor: numero }];
    formulario.reset();
    erro.textContent = '';
    mostrarDespesas();
    descricao.focus();
});

lista.addEventListener('click', (evento) => {
    const botao = evento.target.closest('button[data-id]');
    if (!botao) return;
    despesas = despesas.filter((despesa) => despesa.id !== Number(botao.dataset.id));
    mostrarDespesas();
});

mostrarDespesas();
