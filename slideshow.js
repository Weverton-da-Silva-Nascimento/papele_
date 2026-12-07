'use strict';

const images = [
    {'id': '1', 'url': './IMG/promoção.pdf.png'},
    {'id': '2', 'url': './IMG/promoção 2.pdf.png'},
    {'id': '3', 'url': './IMG/promoção.pdf.png'},
]


const containerItems = document.querySelector('#container-items');

const loadImages = (images, container) => {
    images.forEach(image => {
        container.innerHTML += `
            <div class='item'>
                <img src='${image.url}'>
            </div>
        `
    })
}

loadImages(images, containerItems);

let items = document.querySelectorAll('.item');

const DURATION = 600;   // duração da animação em milissegundos
let animating = false;  // evita cliques durante a animação

const setPosition = (value, animate) => {
    items.forEach(item => {
        item.style.transition = animate ? `transform ${DURATION}ms ease-in-out` : 'none';
        item.style.transform = `translateX(${value}%)`;
    });
};

const next = () => {
    if (animating) return;
    animating = true;

    setPosition(-100, true);              // desliza para a esquerda

    setTimeout(() => {
        containerItems.appendChild(items[0]);   // primeiro vai para o final
        items = document.querySelectorAll('.item');
        setPosition(0, false);                  // volta à posição inicial sem animar
        animating = false;
    }, DURATION);
};

const previous = () => {
    if (animating) return;
    animating = true;

    // coloca o último na frente e o posiciona à esquerda, sem animar
    containerItems.insertBefore(items[items.length - 1], items[0]);
    items = document.querySelectorAll('.item');
    setPosition(-100, false);

    containerItems.offsetWidth;           // força o navegador a aplicar a posição
    setPosition(0, true);                 // desliza para a direita

    setTimeout(() => { animating = false; }, DURATION);
};

document.querySelector('#previous').addEventListener('click', previous);
document.querySelector('#next').addEventListener('click', next);
