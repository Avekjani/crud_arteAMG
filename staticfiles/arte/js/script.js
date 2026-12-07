const header = document.querySelector('header');

if (header) {
    window.addEventListener('scroll', function() {
        header.classList.toggle('sticky', window.scrollY > 0);
    });
}

const imagenes = [
    STATIC_URL + 'img/artm.jpeg',
    STATIC_URL + 'img/artv.jpeg',
    STATIC_URL + 'img/art4.jpeg',
    STATIC_URL + 'img/av.jpg'
];

const heroSection = document.querySelector('.hero');
const intervalo = 5000;
let indiceImagen = 0;

function cambiarImagen() {
    if (!heroSection) return;

    heroSection.style.backgroundImage = `linear-gradient(to left,
        rgba(186, 224, 235, 0.7),
        rgba(216, 163, 211, 0.7),
        rgba(244, 244, 244, 0.7)
    ), url("${imagenes[indiceImagen]}")`;

    indiceImagen = (indiceImagen + 1) % imagenes.length;
}

if (heroSection) {
    setInterval(cambiarImagen, intervalo);
    cambiarImagen();
}

const menu = document.querySelector('#menu-icon');
const navbar = document.querySelector('.menu');
const enlaces = document.querySelectorAll('.menu a');

if (menu && navbar) {
    menu.addEventListener('click', () => {
        const menuAbierto = navbar.classList.toggle('open');
        menu.classList.toggle('bx-x', menuAbierto);
        menu.setAttribute('aria-expanded', String(menuAbierto));
        menu.setAttribute('aria-label', menuAbierto ? 'Cerrar menú' : 'Abrir menú');
    });

    enlaces.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('open');
            menu.classList.remove('bx-x');
            menu.setAttribute('aria-expanded', 'false');
            menu.setAttribute('aria-label', 'Abrir menú');
        });
    });
}

const formContacto = document.getElementById('form-contacto');

if (formContacto) {
    formContacto.addEventListener('submit', function(e) {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        const alerta = document.getElementById('mensaje-alerta');

        if (nombre === '') {
            alerta.style.color = 'red';
            alerta.textContent = 'Por favor, ingresa tu nombre.';
            return;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alerta.style.color = 'red';
            alerta.textContent = 'Por favor, ingresa un correo electrónico válido.';
            return;
        }

        if (mensaje === '') {
            alerta.style.color = 'red';
            alerta.textContent = 'Por favor, escribe un mensaje.';
            return;
        }

        alerta.style.color = 'green';
        alerta.textContent = '¡Mensaje enviado con éxito!';
        formContacto.reset();
    });
}

if (typeof Typed !== 'undefined') {
    new Typed('#typed', {
        strings: [
            'Encuentra tu arte',
            'Creatividad y pasión en cada obra',
            'Explora colecciones y piezas únicas',
            'Apoya a talentos emergentes'
        ],
        typeSpeed: 50,
        backSpeed: 50,
        loop: true,
        cursorChar: ''
    });
}

if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.swiper', {
        direction: 'horizontal',
        loop: true,
        pagination: {
            el: '.swiper-pagination',
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        scrollbar: {
            el: '.swiper-scrollbar',
        },
    });
}
const botonesAlerta_AMG = document.querySelectorAll('.btn');

if (typeof Swal !== 'undefined' && botonesAlerta_AMG.length > 0) {
    botonesAlerta_AMG.forEach(boton => {
        boton.addEventListener('click', (e) => {
            // Si el botón está dentro del formulario de contacto, dejamos que la validación del form actúe
            if (boton.closest('#form-contacto')) return;

            e.preventDefault();
            Swal.fire({
                title: '¡Galería de Arte!',
                text: 'Explora nuestras colecciones y obras disponibles.',
                icon: 'info',
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#6f68bd'
            });
        });
    });
}
const btnCompraArte_AMG = document.querySelector('.hero .btn');
const btnVerMas_AMG = document.querySelector('.aviso .btn');

if (typeof Swal !== 'undefined') {
    if (btnCompraArte_AMG) {
        btnCompraArte_AMG.addEventListener('click', (e) => {
            e.preventDefault();
            Swal.fire({
                title: '¡Compra tu arte!',
                text: 'Descubre piezas únicas y colecciones disponibles en nuestra galería.',
                icon: 'success',
                confirmButtonText: 'Explorar',
                confirmButtonColor: '#6f68bd'
            });
        });
    }

    if (btnVerMas_AMG) {
        btnVerMas_AMG.addEventListener('click', (e) => {
            e.preventDefault();
            Swal.fire({
                title: 'Subasta de artistas emergentes',
                text: 'Conoce las obras exclusivas de talentos prometedores y aparta tu lugar.',
                icon: 'info',
                confirmButtonText: 'Entendido',
                confirmButtonColor: '#6f68bd'
            });
        });
    }
}