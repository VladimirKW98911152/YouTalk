document.addEventListener('DOMContentLoaded', function() {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');
    const body = document.body;
    
    if (burger && nav) {
        burger.addEventListener('click', function() {
            burger.classList.toggle('burger--active');
            nav.classList.toggle('nav--active');
            body.classList.toggle('no-scroll');
            
            const lines = burger.querySelectorAll('.burger__line');
            if (burger.classList.contains('burger--active')) {
                lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                lines[1].style.opacity = '0';
                lines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        });
    }
    
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            burger.classList.remove('burger--active');
            nav.classList.remove('nav--active');
            body.classList.remove('no-scroll');
            
            const lines = burger.querySelectorAll('.burger__line');
            lines[0].style.transform = 'none';
            lines[1].style.opacity = '1';
            lines[2].style.transform = 'none';
        });
    });
    
    const filters = document.querySelectorAll('.filter');
    const cards = document.querySelectorAll('.card');
    
    filters.forEach(filter => {
        filter.addEventListener('click', function() {
            filters.forEach(f => f.classList.remove('filter--active'));
            
            this.classList.add('filter--active');
            
            const filterValue = this.querySelector('.filter__text').textContent;
            
            cards.forEach(card => {
                const cardTags = card.querySelectorAll('.card__tag');
                let hasTag = false;
                
                cardTags.forEach(tag => {
                    if (tag.textContent.includes(filterValue) || filterValue === 'Все') {
                        hasTag = true;
                    }
                });
                
                if (hasTag || filterValue === 'Все') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const emailInput = form.querySelector('input[type="email"]');
            
            if (emailInput && !isValidEmail(emailInput.value)) {
                e.preventDefault();
                emailInput.classList.add('input--error');
                
                let errorMessage = emailInput.nextElementSibling;
                if (!errorMessage || !errorMessage.classList.contains('error-message')) {
                    errorMessage = document.createElement('div');
                    errorMessage.className = 'error-message';
                    errorMessage.textContent = 'Пожалуйста, введите корректный email';
                    errorMessage.style.color = '#ff3333';
                    errorMessage.style.fontSize = '12px';
                    errorMessage.style.marginTop = '4px';
                    emailInput.parentNode.insertBefore(errorMessage, emailInput.nextSibling);
                }
            }
        });
        
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput) {
            emailInput.addEventListener('input', function() {
                this.classList.remove('input--error');
                const errorMessage = this.nextElementSibling;
                if (errorMessage && errorMessage.classList.contains('error-message')) {
                    errorMessage.remove();
                }
            });
        }
    });
    
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    Ленивая загрузка изображений
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                    }
                    
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    const animatedElements = document.querySelectorAll('.card, .article__section, .sidebar__section');
    
    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1
    });
    
    animatedElements.forEach(el => {
        scrollObserver.observe(el);
    });
    
    const style = document.createElement('style');
    style.textContent = `
        .animated {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .burger--active + .nav {
            display: block;
            position: fixed;
            top: 76px;
            left: 0;
            right: 0;
            bottom: 0;
            background: white;
            z-index: 99;
            padding: 24px;
            overflow-y: auto;
        }
        
        .nav--active .nav__list {
            flex-direction: column;
            gap: 16px;
        }
        
        .nav--active .nav__item--dropdown {
            flex-direction: column;
            align-items: flex-start;
        }
        
        .nav--active .nav__submenu {
            position: static;
            display: block;
            box-shadow: none;
            padding-left: 16px;
        }
        
        .no-scroll {
            overflow: hidden;
        }
        
        .input--error {
            border-color: #ff3333 !important;
        }
        
        img.loaded {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
});