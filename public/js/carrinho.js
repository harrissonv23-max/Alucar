// Carrega o carrinho do localStorage (ou array vazio)
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

// Adiciona um carro ao carrinho e salva no localStorage
function adicionarCarrinho(id, modelo, preco) {
    carrinho.push({ id, modelo, preco });
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    mostrarToast(`"${modelo}" adicionado ao carrinho!`);
    atualizarContadorNav();
}

// Remove um item do carrinho pelo índice
function removerItem(index) {
    carrinho.splice(index, 1);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    carregarCarrinho();
    atualizarContadorNav();
}

// Limpa o carrinho completamente
function limparCarrinho() {
    carrinho = [];
    localStorage.removeItem('carrinho');
    carregarCarrinho();
    atualizarContadorNav();
}

// Renderiza a lista de itens do carrinho
function carregarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    const totalSpan = document.getElementById('total');

    if (!lista) return;

    lista.innerHTML = '';
    let total = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = '<li class="carrinho-vazio">Seu carrinho está vazio.</li>';
        if (totalSpan) totalSpan.textContent = 'R$ 0,00';
        return;
    }

    carrinho.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.modelo}</span>
            <span>${formatarMoeda(item.preco)}/dia</span>
            <button class="btn-remover" onclick="removerItem(${index})">✕</button>
        `;
        lista.appendChild(li);
        total += item.preco;
    });

    if (totalSpan) totalSpan.textContent = formatarMoeda(total);
}

// Formata valor numérico para moeda BRL
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Exibe um toast de notificação temporário
function mostrarToast(mensagem) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = mensagem;
    document.body.appendChild(toast);

    // Força reflow para ativar a animação de entrada
    requestAnimationFrame(() => toast.classList.add('toast-show'));

    setTimeout(() => {
        toast.classList.remove('toast-show');
        toast.addEventListener('transitionend', () => toast.remove());
    }, 2500);
}

// Atualiza o contador de itens na navbar
function atualizarContadorNav() {
    const badge = document.getElementById('carrinho-badge');
    if (badge) {
        badge.textContent = carrinho.length > 0 ? carrinho.length : '';
        badge.style.display = carrinho.length > 0 ? 'inline-block' : 'none';
    }
}

// Inicializa ao carregar a página
carregarCarrinho();
atualizarContadorNav();
