/**
 * NeonFuture - Main JavaScript
 * Оптимизирован для производительности
 */

// Конфигурация
const CONFIG = {
    counterValues: {
        projects: 127,
        clients: 89,
        conversion: 35,
        days: 450
    },
    animationDuration: 2000,
    parallaxSpeed: 0.2
};

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('NeonFuture loaded');
    
    // Инициализация компонентов
    initMobileMenu();
    initHeaderScroll();
    initColorSwitcher();
    initCubeInteraction();
    initFormValidation();
    initCountersObserver();
    initParallaxEffect();
    initParticles();
    
    // Ленивая загрузка остальных изображений
    lazyLoadAdditionalImages();
});

// Мобильное меню
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (!menuToggle || !navLinks) return;
    
    menuToggle.addEventListener('click', function() {
        const isActive = navLinks.classList.toggle('active');
        this.setAttribute('aria-expanded', isActive);
        this.innerHTML = isActive 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Закрытие меню при клике вне его
    document.addEventListener('click', function(event) {
        if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
            navLinks.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

// Эффект скролла для хедера
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    
    let lastScroll = 0;
    let ticking = false;
    
    function updateHeader() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Скрыть/показать хедер при скролле
        if (currentScroll > lastScroll && currentScroll > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateHeader);
            ticking = true;
        }
    });
    
    // Инициализация состояния
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    }
}

// Переключение цветовых тем
function initColorSwitcher() {
    const colorOptions = document.querySelectorAll('.color-option');
    const root = document.documentElement;
    
    if (colorOptions.length === 0) return;
    
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Убрать active у всех
            colorOptions.forEach(opt => opt.classList.remove('active'));
            
            // Добавить active к текущему
            this.classList.add('active');
            
            // Применить цветовую схему
            applyColorScheme(this.dataset.color);
            
            // Сохранить в localStorage
            localStorage.setItem('neonfuture-theme', this.dataset.color);
        });
    });
    
    // Восстановить сохраненную тему
    const savedTheme = localStorage.getItem('neonfuture-theme');
    if (savedTheme) {
        const savedOption = document.querySelector(`.color-option[data-color="${savedTheme}"]`);
        if (savedOption) {
            savedOption.click();
        }
    }
    
    function applyColorScheme(scheme) {
        switch(scheme) {
            case 'green':
                root.style.setProperty('--primary-color', '#00ff9d');
                root.style.setProperty('--secondary-color', '#00b3ff');
                root.style.setProperty('--accent-color', '#ffcc00');
                break;
            case 'purple':
                root.style.setProperty('--primary-color', '#9d4edd');
                root.style.setProperty('--secondary-color', '#ff00cc');
                root.style.setProperty('--accent-color', '#ff9d00');
                break;
            default:
                root.style.setProperty('--primary-color', '#00f3ff');
                root.style.setProperty('--secondary-color', '#ff00cc');
                root.style.setProperty('--accent-color', '#00ff9d');
        }
    }
}

// Взаимодействие с 3D кубом
function initCubeInteraction() {
    const cube = document.getElementById('animated-cube');
    if (!cube) return;
    
    let isPaused = false;
    let mouseX = 0;
    let mouseY = 0;
    
    cube.addEventListener('mouseenter', () => {
        if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
            cube.style.animationPlayState = 'paused';
            isPaused = true;
        }
    });
    
    cube.addEventListener('mouseleave', () => {
        if (isPaused) {
            cube.style.animationPlayState = 'running';
            isPaused = false;
        }
    });
    
    // Интерактивное вращение
    cube.addEventListener('mousemove', (e) => {
        if (!isPaused) return;
        
        const rect = cube.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        mouseX = e.clientX - centerX;
        mouseY = e.clientY - centerY;
        
        const rotateY = mouseX / 10;
        const rotateX = -mouseY / 10;
        
        cube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
}

// Валидация формы
function initFormValidation() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        // Показать состояние загрузки
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
        submitBtn.disabled = true;
        
        try {
            // Имитация отправки на сервер
            await simulateServerRequest();
            
            // Показать успех
            showNotification('success', 'Спасибо! Ваша заявка отправлена. Мы свяжемся с вами в течение часа!');
            form.reset();
            
            // Отправить данные в Google Analytics (если есть)
            if (typeof gtag !== 'undefined') {
                gtag('event', 'form_submit', {
                    'event_category': 'Contact',
                    'event_label': 'Main Form'
                });
            }
            
        } catch (error) {
            showNotification('error', 'Ошибка отправки. Пожалуйста, попробуйте еще раз или свяжитесь с нами по телефону.');
        } finally {
            // Восстановить кнопку
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
    
    function validateForm() {
        const name = document.getElementById('name');
        const phone = document.getElementById('phone');
        const email = document.getElementById('email');
        const service = document.getElementById('service');
        
        let isValid = true;
        
        // Сбросить ошибки
        clearErrors();
        
        // Валидация имени
        if (!name.value.trim()) {
            showError(name, 'Введите ваше имя');
            isValid = false;
        }
        
        // Валидация телефона
        const phoneRegex = /^(\+7|8)[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;
        if (!phoneRegex.test(phone.value.replace(/\s/g, ''))) {
            showError(phone, 'Введите корректный номер телефона');
            isValid = false;
        }
        
        // Валидация email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            showError(email, 'Введите корректный email');
            isValid = false;
        }
        
        // Валидация выбора услуги
        if (!service.value) {
            showError(service, 'Выберите тип сайта');
            isValid = false;
        }
        
        return isValid;
    }
    
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        formGroup.classList.add('error');
        
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        errorElement.style.color = '#ff00cc';
        errorElement.style.fontSize = '0.9rem';
        errorElement.style.marginTop = '5px';
        
        input.style.borderColor = '#ff00cc';
    }
    
    function clearErrors() {
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
            const errorMsg = group.querySelector('.error-message');
            if (errorMsg) errorMsg.remove();
            
            const input = group.querySelector('input, textarea, select');
            if (input) input.style.borderColor = '';
        });
    }
    
    function simulateServerRequest() {
        return new Promise((resolve) => {
            setTimeout(resolve, 1500);
        });
    }
}

// Анимированные счетчики
function initCountersObserver() {
    const statsSection = document.getElementById('stats');
    if (!statsSection) return;
    
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    observer.observe(statsSection);
    
    function animateCounters() {
        const counters = [
            { id: 'counter1', end: CONFIG.counterValues.projects },
            { id: 'counter2', end: CONFIG.counterValues.clients },
            { id: 'counter3', end: CONFIG.counterValues.conversion },
            { id: 'counter4', end: CONFIG.counterValues.days }
        ];
        
        counters.forEach(counter => {
            animateCounter(counter.id, 0, counter.end, CONFIG.animationDuration);
        });
    }
    
    function animateCounter(id, start, end, duration) {
        const element = document.getElementById(id);
        if (!element) return;
        
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value.toLocaleString('ru-RU');
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        
        window.requestAnimationFrame(step);
    }
}

// Параллакс эффект
function initParallaxEffect() {
    const floatingElements = document.querySelectorAll('.floating-element');
    if (floatingElements.length === 0) return;
    
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        floatingElements.forEach((el, index) => {
            const speed = CONFIG.parallaxSpeed + (index * 0.1);
            const yPos = -(scrolled * speed);
            
            // Используем transform для лучшей производительности
            el.style.transform = `translate3d(0, ${yPos}px, 0) rotate(${scrolled * 0.1}deg)`;
        });
        
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Частицы при клике
function initParticles() {
    const container = document.querySelector('.floating-elements');
    if (!container) return;
    
    // Ограничим количество частиц для производительности
    let particleCount = 0;
    const MAX_PARTICLES = 20;
    
    document.addEventListener('click', function(e) {
        if (particleCount >= MAX_PARTICLES) return;
        
        const particle = createParticle(e.clientX, e.clientY);
        container.appendChild(particle);
        particleCount++;
        
        setTimeout(() => {
            particle.remove();
            particleCount--;
        }, 6000);
    });
    
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'floating-element';
        
        // Случайный размер
        const size = Math.random() * 60 + 20;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Позиция
        particle.style.left = `${x - size/2}px`;
        particle.style.top = `${y - size/2}px`;
        
        // Случайный цвет
        const colors = [
            'rgba(0, 243, 255, 0.1)',
            'rgba(255, 0, 204, 0.1)',
            'rgba(0, 255, 157, 0.1)'
        ];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Случайная анимация
        const duration = Math.random() * 4 + 4;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${Math.random() * 2}s`;
        
        // Оптимизация
        particle.style.willChange = 'transform, opacity';
        particle.style.transform = 'translateZ(0)';
        
        return particle;
    }
}

// Ленивая загрузка дополнительных изображений
function lazyLoadAdditionalImages() {
    // Если на странице появятся дополнительные изображения
    const lazyImages = [].slice.call(document.querySelectorAll('img[data-src]:not(.lazy-loaded)'));
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('lazy-loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        lazyImages.forEach((img) => imageObserver.observe(img));
    } else {
        // Fallback для старых браузеров
        lazyImages.forEach((img) => {
            img.src = img.dataset.src;
            img.classList.add('lazy-loaded');
        });
    }
}

// Уведомления
function showNotification(type, message) {
    // Удалить существующие уведомления
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Стили для уведомления
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 255, 157, 0.9)' : 'rgba(255, 0, 204, 0.9)'};
        color: #050510;
        padding: 15px 20px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        z-index: 9999;
        max-width: 400px;
        animation: slideIn 0.3s ease;
        backdrop-filter: blur(10px);
        border: 1px solid ${type === 'success' ? '#00ff9d' : '#ff00cc'};
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 10px;
        margin-right: 15px;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        font-size: 1rem;
        padding: 0;
        opacity: 0.7;
        transition: opacity 0.3s;
    `;
    
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    });
    
    document.body.appendChild(notification);
    
    // Автоматическое скрытие через 5 секунд
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Добавление CSS для анимации уведомлений
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Оптимизация производительности
(function() {
    // Отложенная загрузка шрифтов
    if ('fonts' in document) {
        document.fonts.ready.then(() => {
            document.body.classList.add('fonts-loaded');
        });
    }
    
    // Preconnect для важных доменов
    const preconnectLinks = [
        'https://fonts.googleapis.com',
        'https://fonts.gstatic.com',
        'https://cdnjs.cloudflare.com'
    ];
    
    preconnectLinks.forEach(domain => {
        const link = document.createElement('link');
        link.rel = 'preconnect';
        link.href = domain;
        link.crossOrigin = 'anonymous';
        document.head.appendChild(link);
    });
    
    // Измерение метрик производительности
    if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                console.log(`${entry.name}: ${entry.startTime}`);
            }
        });
        
        observer.observe({ entryTypes: ['paint', 'largest-contentful-paint', 'layout-shift'] });
    }
})();