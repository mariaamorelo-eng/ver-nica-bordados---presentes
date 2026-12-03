// Aguarda o carregamento completo do HTML antes de rodar o código
document.addEventListener('DOMContentLoaded', () => {

    // ==================== 1. MENU MOBILE (CELULAR) ====================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Abre ou fecha o menu ao clicar no ícone ☰
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('aberto');
    });

    // Fecha o menu automaticamente quando o usuário clica em algum link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('aberto');
        });
    });


    // ==================== 2. FILTRO DO CATÁLOGO DE PRODUTOS ====================
    const botoesFiltro = document.querySelectorAll('.filtro-btn');
    const cardsProdutos = document.querySelectorAll('.card');

    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões e coloca apenas no clicado
            botoesFiltro.forEach(btn => btn.classList.remove('active'));
            botao.classList.add('active');

            // Pega o nome da categoria do botão clicado
            const categoriaSelecionada = botao.getAttribute('data-categoria');

            // Mostra ou esconde os cards conforme a categoria
            cardsProdutos.forEach(card => {
                const categoriaCard = card.getAttribute('data-categoria');

                if (categoriaSelecionada === 'todos' || categoriaSelecionada === categoriaCard) {
                    card.classList.remove('escondido');
                } else {
                    card.classList.add('escondido');
                }
            });
        });
    });


    // ==================== 3. ANO AUTOMÁTICO NO RODAPÉ ====================
    const spanAno = document.getElementById('ano-atual');
    if (spanAno) {
        spanAno.textContent = new Date().getFullYear();
    }
});


// ==================== 4. ORÇAMENTO PERSONALIZADO NO WHATSAPP ====================
// Função chamada pelos botões dos cards no HTML
function pedirOrcamento(nomeProduto) {
    const telefone = '5511970757072'; // WhatsApp oficial da Verônica
    const mensagem = `Olá Verônica! Vim pelo site e gostaria de fazer um orçamento para: *${nomeProduto}*.`;
    
    // Codifica o texto para formato de URL e abre o WhatsApp em nova aba
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank');
}