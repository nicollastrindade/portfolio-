// gallery.js - Funcionalidades específicas para a galeria

document.addEventListener('DOMContentLoaded', function() {
    // Filtragem de categorias
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remover classe active de todos os botões
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Adicionar classe active ao botão clicado
            button.classList.add('active');
            
            // Obter o filtro selecionado
            const filter = button.getAttribute('data-filter');
            
            // Filtrar os itens da galeria
            galleryItems.forEach(item => {
                if (filter === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    if (item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
    
    // Modal de visualização
    const modal = document.getElementById('preview-modal');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalExternalLink = document.getElementById('modal-external-link');
    const closeModal = document.querySelector('.modal-close');
    const closeModalBtn = document.getElementById('modal-close-btn');
    const previewButtons = document.querySelectorAll('.preview-btn');
    
    // Abrir modal
    previewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const type = this.getAttribute('data-type');
            const title = this.getAttribute('data-title');
            const imageSrc = this.getAttribute('data-image');
            const externalLink = this.getAttribute('data-link');
            const item = this.closest('.gallery-item');
            const description = item.querySelector('.gallery-info p').textContent;
            
            // Configurar o modal com os dados
            modalImage.src = imageSrc;
            modalImage.alt = title;
            modalTitle.textContent = title;
            modalDescription.textContent = description;
            
            // Configurar link externo baseado no tipo
            if (type === 'wireframe' || type === 'apresentacao') {
                modalExternalLink.href = externalLink;
                modalExternalLink.style.display = 'inline-flex';
                modalExternalLink.innerHTML = '<i class="fas fa-external-link-alt"></i> Ver no Canva';
            } else {
                modalExternalLink.style.display = 'none';
            }
            
            // Exibir o modal
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Fechar modal
    function closeModalFunction() {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    closeModal.addEventListener('click', closeModalFunction);
    closeModalBtn.addEventListener('click', closeModalFunction);
    
    // Fechar modal ao clicar fora do conteúdo
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunction();
        }
    });
    
    // Fechar modal com a tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModalFunction();
        }
    });
    
    // Inicializar partículas
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: { value: 30, density: { enable: true, value_area: 800 } },
                color: { value: "#B54D4D" },
                opacity: { value: 0.5, random: true },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: "#B54D4D", opacity: 0.4, width: 1 },
                move: { enable: true, speed: 2, direction: "none", random: true, straight: false, out_mode: "out" }
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: { enable: true, mode: "grab" },
                    onclick: { enable: true, mode: "push" },
                    resize: true
                }
            }
        });
    }

    // Animações de entrada para os itens da galeria
    function animateGalleryItems() {
        galleryItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Inicializar animações quando a página carrega
    setTimeout(animateGalleryItems, 500);
});