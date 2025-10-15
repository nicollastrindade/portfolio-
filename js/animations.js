// animations.js - Versão Refatorada
class PortfolioAnimations {
    constructor() {
        this.animations = [];
        this.observers = [];
        this.init();
    }

    init() {
        document.addEventListener('DOMContentLoaded', () => {
            // Pequeno delay para garantir que todos os elementos estejam renderizados
            setTimeout(() => {
                this.setupTypewriterAnimations();
                this.setupScrollAnimations();
                this.setupSkillBarAnimations();
                this.addAnimationClasses();
            }, 100);
        });
    }

    // Configura animações de máquina de escrever (typewriter)
    setupTypewriterAnimations() {
        const typewriterElements = document.querySelectorAll('.typewriter');
        
        if (typewriterElements.length === 0) return;
        
        typewriterElements.forEach(el => {
            const originalText = el.textContent;
            const typingSpeed = parseInt(el.dataset.speed) || 100;
            const cursorBlinkSpeed = parseInt(el.dataset.cursorSpeed) || 500;
            
            el.textContent = '';
            el.style.setProperty('--cursor-visibility', 'visible');
            
            let i = 0;
            const type = () => {
                if (i < originalText.length) {
                    el.textContent += originalText.charAt(i);
                    i++;
                    setTimeout(type, typingSpeed);
                } else {
                    // Remover cursor após finalizar (opcional)
                    setTimeout(() => {
                        el.style.setProperty('--cursor-visibility', 'hidden');
                    }, 2000);
                }
            };
            
            // Iniciar animação com pequeno delay
            setTimeout(type, 300);
        });
    }

    // Configura animações baseadas em scroll
    setupScrollAnimations() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        if (animatedElements.length === 0) return;
        
        const scrollObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                    scrollObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        });
        
        animatedElements.forEach(el => {
            scrollObserver.observe(el);
        });
        
        // Guardar referência para limpeza posterior se necessário
        this.observers.push(scrollObserver);
    }

    // Animação individual para elementos
    animateElement(element) {
        const animationType = element.dataset.animation || 'fadeInUp';
        const duration = element.dataset.duration || '0.6s';
        const delay = element.dataset.delay || '0s';
        
        element.style.animation = `${animationType} ${duration} ease-out ${delay} forwards`;
        element.classList.add('animated');
    }

    // Configura animações das barras de habilidades
    setupSkillBarAnimations() {
        const skillBars = document.querySelectorAll('.skill-progress');
        if (skillBars.length === 0) return;
        
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.dataset.width || '0%';
                    const speed = entry.target.dataset.speed || '1.5s';
                    
                    entry.target.style.transition = `width ${speed} ease-out`;
                    entry.target.style.width = width;
                    
                    // Adicionar animação de contagem se necessário
                    if (entry.target.parentElement.querySelector('.skill-percent')) {
                        this.animateNumberCount(entry.target);
                    }
                    
                    skillObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });
        
        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });
        
        this.observers.push(skillObserver);
    }

    // Animação de contagem para números (se aplicável)
    animateNumberCount(skillBar) {
        const percentElement = skillBar.parentElement.querySelector('.skill-percent');
        if (!percentElement) return;
        
        const targetPercent = parseInt(skillBar.dataset.width);
        const duration = parseInt(skillBar.dataset.speed) * 1000 || 1500;
        const startPercent = 0;
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            const currentPercent = Math.floor(progress * targetPercent);
            percentElement.textContent = `${currentPercent}%`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                percentElement.textContent = `${targetPercent}%`;
            }
        };
        
        requestAnimationFrame(animate);
    }

    // Adiciona classes de animação aos elementos
    addAnimationClasses() {
        // Seções
        document.querySelectorAll('section').forEach((section, index) => {
            section.classList.add('animate-on-scroll');
            section.dataset.animation = 'fadeInUp';
            section.dataset.delay = `${index * 0.1}s`;
        });
        
        // Projetos
        document.querySelectorAll('.project-item').forEach((item, index) => {
            item.classList.add('animate-on-scroll');
            item.dataset.animation = 'fadeInUp';
            item.dataset.delay = `${index * 0.15}s`;
        });
        
        // Galeria
        document.querySelectorAll('.gallery-item').forEach((item, index) => {
            item.classList.add('animate-on-scroll');
            item.dataset.animation = 'fadeIn';
            item.dataset.delay = `${index * 0.1}s`;
        });
    }

    // Limpar observers (para casos de SPA onde precisamos limpar)
    cleanup() {
        this.observers.forEach(observer => {
            observer.disconnect();
        });
        this.observers = [];
    }
}

// Inicializar animações quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.portfolioAnimations = new PortfolioAnimations();
});

// Exportar para uso em outros módulos (se necessário)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PortfolioAnimations;
}