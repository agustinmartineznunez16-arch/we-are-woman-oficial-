// ===== Menú Hamburguesa =====
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', nav.classList.contains('active'));
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// ===== Botón Volver Arriba =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===== Validación del Formulario =====
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    
    // Validar nombre
    const nombre = document.getElementById('nombre');
    const nombreError = document.getElementById('nombre-error');
    
    if (nombre.value.trim() === '') {
        nombre.classList.add('error');
        nombreError.textContent = 'Por favor, ingresa tu nombre';
        isValid = false;
    } else if (nombre.value.trim().length < 2) {
        nombre.classList.add('error');
        nombreError.textContent = 'El nombre debe tener al menos 2 caracteres';
        isValid = false;
    } else {
        nombre.classList.remove('error');
        nombreError.textContent = '';
    }
    
    // Validar apellido
    const apellido = document.getElementById('apellido');
    const apellidoError = document.getElementById('apellido-error');
    
    if (apellido.value.trim() === '') {
        apellido.classList.add('error');
        apellidoError.textContent = 'Por favor, ingresa tu apellido';
        isValid = false;
    } else if (apellido.value.trim().length < 2) {
        apellido.classList.add('error');
        apellidoError.textContent = 'El apellido debe tener al menos 2 caracteres';
        isValid = false;
    } else {
        apellido.classList.remove('error');
        apellidoError.textContent = '';
    }
    
    // Validar email
    const email = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email.value.trim() === '') {
        email.classList.add('error');
        emailError.textContent = 'Por favor, ingresa tu correo electrónico';
        isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
        email.classList.add('error');
        emailError.textContent = 'Por favor, ingresa un correo electrónico válido';
        isValid = false;
    } else {
        email.classList.remove('error');
        emailError.textContent = '';
    }
    
    // Validar teléfono (opcional)
    const telefono = document.getElementById('telefono');
    const telefonoError = document.getElementById('telefono-error');
    
    if (telefono.value.trim() !== '') {
        const phoneRegex = /^[+]?[\d\s\-()]{10,}$/;
        if (!phoneRegex.test(telefono.value.trim())) {
            telefono.classList.add('error');
            telefonoError.textContent = 'Por favor, ingresa un número de teléfono válido';
            isValid = false;
        } else {
            telefono.classList.remove('error');
            telefonoError.textContent = '';
        }
    } else {
        telefono.classList.remove('error');
        telefonoError.textContent = '';
    }
    
    // Validar asunto
    const asunto = document.getElementById('asunto');
    const asuntoError = document.getElementById('asunto-error');
    
    if (asunto.value === '') {
        asunto.classList.add('error');
        asuntoError.textContent = 'Por favor, selecciona un asunto';
        isValid = false;
    } else {
        asunto.classList.remove('error');
        asuntoError.textContent = '';
    }
    
    // Validar mensaje
    const mensaje = document.getElementById('mensaje');
    const mensajeError = document.getElementById('mensaje-error');
    
    if (mensaje.value.trim() === '') {
        mensaje.classList.add('error');
        mensajeError.textContent = 'Por favor, ingresa tu mensaje';
        isValid = false;
    } else if (mensaje.value.trim().length < 10) {
        mensaje.classList.add('error');
        mensajeError.textContent = 'El mensaje debe tener al menos 10 caracteres';
        isValid = false;
    } else {
        mensaje.classList.remove('error');
        mensajeError.textContent = '';
    }
    
    // Si el formulario es válido
    if (isValid) {
        alert('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.');
        contactForm.reset();
    }
});

// ===== Validación en tiempo real =====
const formInputs = document.querySelectorAll('.form-input, .form-textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() !== '') {
            input.classList.remove('error');
            const errorElement = document.getElementById(`${input.id}-error`);
            if (errorElement) {
                errorElement.textContent = '';
            }
        }
    });
});

// ===== Animación de scroll para los enlaces de navegación =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Animación al hacer scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.querySelectorAll('.about-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== Función para botón de compra =====
function showBuyMessage(button) {
    const productCard = button.closest('.product-card');
    const productName = productCard.querySelector('.product-name').textContent;
    const productPrice = productCard.querySelector('.product-price').textContent;
    
    alert(`¡Gracias por tu interés!\n\nProducto: ${productName}\nPrecio: ${productPrice}\n\nTu producto ha sido agregado al carrito.`);
}

// ===== Banner de Cookies =====
document.addEventListener('DOMContentLoaded', () => {
    const cookieBanner = document.getElementById('cookieBanner');
    const acceptCookies = document.getElementById('acceptCookies');
    const rejectCookies = document.getElementById('rejectCookies');

    // Verificar si el usuario ya aceptó/rechazó cookies
    function checkCookieConsent() {
        const cookieConsent = localStorage.getItem('cookieConsent');
        // Mostrar banner siempre para que puedas verlo (comentar esta línea después)
        if (cookieBanner) {
            cookieBanner.classList.add('show');
        }
        
        // Código original (descomentar después de verificar que funciona):
        // if (!cookieConsent) {
        //     if (cookieBanner) {
        //         cookieBanner.classList.add('show');
        //     }
        // }
    }

    // Aceptar cookies
    if (acceptCookies) {
        acceptCookies.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            if (cookieBanner) {
                cookieBanner.classList.remove('show');
            }
        });
    }

    // Rechazar cookies
    if (rejectCookies) {
        rejectCookies.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'rejected');
            if (cookieBanner) {
                cookieBanner.classList.remove('show');
            }
        });
    }

    // Iniciar verificación de cookies al cargar la página
    checkCookieConsent();
});

// ===== Formulario de Newsletter =====
const newsletterForm = document.getElementById('newsletterForm');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = newsletterForm.querySelector('.newsletter-input').value;
        
        if (email && email.includes('@')) {
            alert('¡Gracias por suscribirte a nuestro newsletter! Pronto recibirás novedades de We Are Women.');
            newsletterForm.reset();
        } else {
            alert('Por favor, ingresa un correo electrónico válido.');
        }
    });
}
