// main.js
document.addEventListener('DOMContentLoaded', function() {
    // Loader inicial
    window.addEventListener('load', function() {
        const loader = document.getElementById('loader');
        setTimeout(() => {
            loader.style.opacity = '0';
            loader.style.visibility = 'hidden';
        }, 1500);
    });

    // Cursor personalizado
    function initCustomCursor() {
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');
        
        if (!cursorDot || !cursorOutline) return;
        
        document.addEventListener('mousemove', function(e) {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            
            // Delay no outline para efeito suave
            setTimeout(() => {
                cursorOutline.style.left = `${posX}px`;
                cursorOutline.style.top = `${posY}px`;
            }, 100);
        });
        
        // Efeitos de hover
        const hoverElements = document.querySelectorAll('a, button, .project-item, .gallery-item, .submit-btn');
        
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorDot.style.transform = 'scale(1.5)';
                cursorOutline.style.transform = 'scale(1.5)';
                cursorOutline.style.borderColor = 'var(--accent-color)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursorDot.style.transform = 'scale(1)';
                cursorOutline.style.transform = 'scale(1)';
                cursorOutline.style.borderColor = 'var(--primary-color)';
            });
        });
        
        // Ativar cursor personalizado
        document.body.classList.add('cursor-active');
    }

    // Navegação fixa ao scrollar
    function initFixedHeader() {
        const header = document.querySelector('.top-header');
        if (!header) return;
        
        const scrollThreshold = 100;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > scrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Ativar seção atual no menu
            activateCurrentSection();
        });
    }

    // Menu mobile
    function initMobileMenu() {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const navigation = document.querySelector('.top-navigation');
        
        if (!menuToggle || !navigation) return;
        
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navigation.classList.toggle('active');
            document.body.style.overflow = navigation.classList.contains('active') ? 'hidden' : '';
        });
        
        // Fechar menu ao clicar em um link
        const navLinks = document.querySelectorAll('.top-nav-item');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navigation.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Navegação suave
    function initSmoothScrolling() {
        const navLinks = document.querySelectorAll('a[href^="#"]');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = document.querySelector('.top-header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Ativar seção atual no menu
    function activateCurrentSection() {
        const sections = document.querySelectorAll('.portfolio-section');
        const navLinks = document.querySelectorAll('.top-nav-item');
        
        if (sections.length === 0 || navLinks.length === 0) return;
        
        let currentSection = '';
        const headerHeight = document.querySelector('.top-header').offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop - headerHeight - 100 && 
                window.scrollY < sectionTop + sectionHeight - headerHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Efeito parallax
    function initParallax() {
        const parallaxElements = document.querySelectorAll('.parallax-layer');
        
        if (parallaxElements.length === 0) return;
        
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.getAttribute('data-speed')) || 0.5;
                element.style.transform = `translateY(${scrollPosition * speed}px)`;
            });
        });
    }

    // Modo claro/escuro
    function initThemeToggle() {
        const themeToggle = document.createElement('button');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        themeToggle.classList.add('theme-toggle');
        themeToggle.setAttribute('aria-label', 'Alternar modo claro/escuro');
        
        // Estilizar o botão
        themeToggle.style.position = 'fixed';
        themeToggle.style.bottom = '20px';
        themeToggle.style.right = '20px';
        themeToggle.style.width = '50px';
        themeToggle.style.height = '50px';
        themeToggle.style.borderRadius = '50%';
        themeToggle.style.backgroundColor = 'var(--primary-color)';
        themeToggle.style.color = 'var(--light-color)';
        themeToggle.style.border = 'none';
        themeToggle.style.cursor = 'pointer';
        themeToggle.style.zIndex = '100';
        themeToggle.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.2)';
        themeToggle.style.transition = 'all 0.3s ease';
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'dark');
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'light');
            }
        });
        
        // Verificar preferência salva
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
        
        document.body.appendChild(themeToggle);
    }

    // Formulário de contato
    function initContactForm() {
        const contactForm = document.querySelector('.contact-form');
        
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            
            // Simular envio
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = 'Mensagem Enviada!';
                submitBtn.style.backgroundColor = '#4CAF50';
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                    this.reset();
                }, 2000);
            }, 1500);
        });
    }

    // Galeria lightbox
    function initGalleryLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        
        if (galleryItems.length === 0) return;
        
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const img = this.querySelector('img');
                const titleEl = this.querySelector('h3');
                const descEl = this.querySelector('p');
                
                if (!img) return;
                
                const imgSrc = img.src;
                const title = titleEl ? titleEl.textContent : '';
                const description = descEl ? descEl.textContent : '';
                
                // Criar lightbox
                const lightbox = document.createElement('div');
                lightbox.classList.add('lightbox');
                lightbox.innerHTML = `
                    <div class="lightbox-content">
                        <span class="lightbox-close">&times;</span>
                        <img src="${imgSrc}" alt="${title}">
                        <div class="lightbox-caption">
                            <h3>${title}</h3>
                            <p>${description}</p>
                        </div>
                    </div>
                `;
                
                // Estilos para o lightbox
                lightbox.style.position = 'fixed';
                lightbox.style.top = '0';
                lightbox.style.left = '0';
                lightbox.style.width = '100%';
                lightbox.style.height = '100%';
                lightbox.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
                lightbox.style.display = 'flex';
                lightbox.style.alignItems = 'center';
                lightbox.style.justifyContent = 'center';
                lightbox.style.zIndex = '1000';
                lightbox.style.opacity = '0';
                lightbox.style.transition = 'opacity 0.3s ease';
                
                // Estilos para o conteúdo do lightbox
                const lightboxContent = lightbox.querySelector('.lightbox-content');
                lightboxContent.style.position = 'relative';
                lightboxContent.style.maxWidth = '90%';
                lightboxContent.style.maxHeight = '90%';
                
                // Estilos para a imagem
                const lightboxImg = lightbox.querySelector('img');
                lightboxImg.style.maxWidth = '100%';
                lightboxImg.style.maxHeight = '80vh';
                lightboxImg.style.borderRadius = '8px';
                
                // Estilos para a legenda
                const lightboxCaption = lightbox.querySelector('.lightbox-caption');
                lightboxCaption.style.color = 'white';
                lightboxCaption.style.textAlign = 'center';
                lightboxCaption.style.marginTop = '15px';
                
                // Estilos para o botão de fechar
                const closeBtn = lightbox.querySelector('.lightbox-close');
                closeBtn.style.position = 'absolute';
                closeBtn.style.top = '-40px';
                closeBtn.style.right = '0';
                closeBtn.style.color = 'white';
                closeBtn.style.fontSize = '30px';
                closeBtn.style.cursor = 'pointer';
                
                document.body.appendChild(lightbox);
                document.body.style.overflow = 'hidden';
                
                // Animar abertura
                setTimeout(() => {
                    lightbox.style.opacity = '1';
                }, 10);
                
                // Fechar lightbox
                function closeLightbox() {
                    lightbox.style.opacity = '0';
                    setTimeout(() => {
                        if (lightbox.parentNode) {
                            document.body.removeChild(lightbox);
                        }
                        document.body.style.overflow = '';
                    }, 300);
                }
                
                closeBtn.addEventListener('click', closeLightbox);
                lightbox.addEventListener('click', (e) => {
                    if (e.target === lightbox) closeLightbox();
                });
                
                // Fechar com ESC
                document.addEventListener('keydown', function escHandler(e) {
                    if (e.key === 'Escape') {
                        closeLightbox();
                        document.removeEventListener('keydown', escHandler);
                    }
                });
            });
        });
    }

    // Inicializar todas as funcionalidades
    function init() {
        initCustomCursor();
        initFixedHeader();
        initMobileMenu();
        initSmoothScrolling();
        initParallax();
        initThemeToggle();
        initContactForm();
        initGalleryLightbox();
        
        // Inicializar animações após um delay
        setTimeout(() => {
            document.body.classList.add('loaded');
            document.querySelectorAll('.portfolio-section').forEach(section => {
                section.style.opacity = '1';
                section.style.visibility = 'visible';
            });
        }, 1000);
    }

    // Iniciar quando o DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
});