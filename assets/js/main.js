// ==========================================================
// 1. Animação de entrada ao rolar a página
// Os blocos com a classe "revelar" aparecem quando entram na tela.
// Se o navegador não tiver IntersectionObserver, mostramos tudo de uma vez.
// ==========================================================
const elementos = document.querySelectorAll('.revelar');

if ('IntersectionObserver' in window) {
  const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elementos.forEach(function (elemento) {
    observador.observe(elemento);
  });
} else {
  elementos.forEach(function (elemento) {
    elemento.classList.add('visivel');
  });
}


// ==========================================================
// 2. Menu no celular
// O botão abre e fecha a gaveta do menu. Também fecha com Esc
// e quando a pessoa clica em um link.
// ==========================================================
const botaoMenu = document.querySelector('.menu-botao');
const menu = document.querySelector('#menu');

if (botaoMenu && menu) {
  function definirMenu(aberto) {
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.querySelector('.sr-only').textContent = aberto ? 'Fechar menu' : 'Abrir menu';
    menu.classList.toggle('aberto', aberto);
  }

  botaoMenu.addEventListener('click', function () {
    definirMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
  });

  menu.addEventListener('click', function (evento) {
    if (evento.target.closest('a')) {
      definirMenu(false);
    }
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape') {
      definirMenu(false);
      botaoMenu.focus();
    }
  });
}


// ==========================================================
// 3. Ano atual no rodapé
// ==========================================================
document.querySelectorAll('[data-ano]').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});


// ==========================================================
// 4. Tema claro/escuro
// O tema inicial é definido por um pequeno script no <head> (para a página
// não piscar). Aqui só cuidamos do botão: ele troca o tema, salva a escolha
// no navegador (localStorage) e atualiza a cor da barra do navegador.
// ==========================================================
const botaoTema = document.querySelector('.tema-botao');
const metaCor = document.querySelector('meta[name="theme-color"]');
const coresDoTema = { claro: '#f5f6f9', escuro: '#12141c' };

function aplicarTema(tema, salvar) {
  document.documentElement.dataset.tema = tema;
  if (botaoTema) {
    botaoTema.setAttribute('aria-pressed', String(tema === 'escuro'));
  }
  if (metaCor) {
    metaCor.setAttribute('content', coresDoTema[tema]);
  }
  if (salvar) {
    try {
      localStorage.setItem('tema', tema);
    } catch (erro) {
      // sem localStorage (modo privado, por exemplo): o tema vale só nesta visita
    }
  }
}

if (botaoTema) {
  aplicarTema(document.documentElement.dataset.tema === 'escuro' ? 'escuro' : 'claro', false);

  botaoTema.addEventListener('click', function () {
    const escuroAgora = document.documentElement.dataset.tema === 'escuro';
    aplicarTema(escuroAgora ? 'claro' : 'escuro', true);
  });
}
