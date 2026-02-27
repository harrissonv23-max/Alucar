let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function adicionarCarrinho(modelo, preco) {
    carrinho.push({ modelo, preco });
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    alert('Carro adicionado ao carrinho!');
}

function carregarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    const totalSpan = document.getElementById('total');

    if (!lista) return;

    lista.innerHTML = '';
    let total = 0;

    carrinho.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.modelo} - R$ ${item.preco}/dia`;
        lista.appendChild(li);
        total += item.preco;
    });

    totalSpan.textContent = total;
}

carregarCarrinho();
