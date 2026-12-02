const header = document.querySelector('header');
const botones = document.querySelectorAll('.btn');
botones.forEach(boton => {
    boton.addEventListener('click', (e) => {
        e.preventDefault();
        alert('¡Gracias por tu interés en nuestra galería de arte!');
    });
});
const enlacesMenu = document.querySelectorAll('.menu a');
enlacesMenu.forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        const destinoId = enlace.getAttribute('href');
        if (destinoId.startsWith('#')) {
            e.preventDefault();
            const seccionDestino = document.querySelector(destinoId);
            if (seccionDestino) {
                seccionDestino.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 60);
});

const imagenes =[
    'img/02.jpg',
    'img/o3.jpg',
    'img/04.jpg',
    'img/o1.jpg'
]

const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen= 0;

function cambiarImagen() {
    heroSection.style.backgroundImage = `linear-gradient(to left, 
    rgba(190, 15, 15, 0.9), 
    rgba(17, 17, 194, 0.77),
    rgba(215, 37, 180, 0.79)
    ), url(${imagenes[indiceImagen]})`;
    indiceImagen = (indiceImagen + 1) % imagenes.length;
}
setInterval(cambiarImagen, intervalo);