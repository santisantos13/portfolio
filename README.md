# Portfólio | Santhiago

Meu portfólio pessoal, feito do zero com HTML, CSS e JavaScript, para apresentar quem eu sou, a minha história, os meus projetos e o andamento dos meus estudos.

**Site no ar:** https://santisantos13.github.io/portfolio/

## O que tem no site

- **Início:** apresentação, ficha de identificação e botões de currículo e contato
- **Projetos:** Combinado!, LIGO! e demais projetos, com captura de tela, funcionalidades, tecnologias e status
- **Sobre mim:** resumo da transição da logística para o desenvolvimento (a história completa fica em `historia.html`)
- **Trajetória:** formação e experiência profissional em linha do tempo
- **Tecnologias:** organizadas por categoria, separando o que está em projetos do que está em estudo
- **Contato:** e-mail, LinkedIn, GitHub e currículo em PDF

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, Grid, Flexbox, media queries e `prefers-reduced-motion`)
- JavaScript puro (menu no celular e animações de entrada com IntersectionObserver)

## Estrutura

```
📦 portfolio
 ┣ 📄 index.html       → página principal
 ┣ 📄 historia.html    → página "Minha história"
 ┗ 📂 assets
   ┣ 📂 css            → reset.css e style.css (comentado por seções)
   ┣ 📂 js             → main.js
   ┣ 📂 docs           → currículo em PDF
   ┗ 📂 images         → foto e capturas de tela em projetos/
```

## Como trocar uma captura de tela

Salve a nova imagem (de preferência `.webp`) em `assets/images/projetos/` e troque o `src` e o `alt` do card em `index.html`.

## Como rodar localmente

Clone o repositório e abra o arquivo `index.html` no navegador (ou use o Live Server do VS Code).

## Autor

Santhiago, estudante de Análise e Desenvolvimento de Sistemas.

- GitHub: [santisantos13](https://github.com/santisantos13)
- LinkedIn: [santsantos](https://www.linkedin.com/in/santsantos/)
