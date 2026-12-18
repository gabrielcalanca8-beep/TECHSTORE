let carrinho = [];

const modalCarrinho = document.getElementById('modal-carrinho');
const listaItens = document.getElementById('itens-carrinho');
const contadorCarrinho = document.getElementById('contador-carrinho');
const totalCarrinho = document.getElementById('total-carrinho');

document.getElementById('btn-carrinho').addEventListener('click', () => {
    modalCarrinho.classList.remove('carrinho-oculto');
});

document.getElementById('btn-fechar-carrinho').addEventListener('click', () => {
    modalCarrinho.classList.add('carrinho-oculto');
});

document.querySelectorAll('.btn-adicionar').forEach((botao) => {
    botao.addEventListener('click', () => {
        const nome = botao.getAttribute('data-nome');
        const preco = parseFloat(botao.getAttribute('data-preco'));

        carrinho.push({ nome, preco });
        atualizarCarrinho();
        modalCarrinho.classList.remove('carrinho-oculto');
    });
});

function removerItem(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    listaItens.innerHTML = '';
    let total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;

        const li = document.createElement('li');
        li.innerHTML = `
            <div>
                <strong>${item.nome}</strong><br>
                <span>R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
            </div>
            <button type="button" class="btn-remover" onclick="removerItem(${index})">Remover</button>
        `;
        listaItens.appendChild(li);
    });

    contadorCarrinho.innerText = carrinho.length;
    totalCarrinho.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

document.getElementById('btn-whatsapp').addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    // COLOQUE SEU NÚMERO REAL AQUI (55 + DDD + 9 + número)
    const telefone = '5511914779462';

    let mensagem = 'Olá! Gostaria de finalizar o seguinte pedido na *TECHSTORE*:\n\n';
    let total = 0;

    carrinho.forEach((item) => {
        mensagem += '- ' + item.nome + ': R$ ' + item.preco.toFixed(2).replace('.', ',') + '\n';
        total += item.preco;
    });

    mensagem += '\n*Total: R$ ' + total.toFixed(2).replace('.', ',') + '*';

    const url = 'https://wa.me' + '/' + telefone + '?text=' + encodeURIComponent(mensagem);
    window.open(url, '_blank');
});
