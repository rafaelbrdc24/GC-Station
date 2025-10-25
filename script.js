// Game Center Station - JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Elementos principais
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const downloadBtns = document.querySelectorAll('.download-btn');
    
    // Navegação entre seções
    function initNavigation() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remove active de todos os links
                navLinks.forEach(l => l.classList.remove('active'));
                
                // Adiciona active ao link clicado
                this.classList.add('active');
                
                // Remove active de todas as seções
                sections.forEach(section => section.classList.remove('active'));
                
                // Adiciona active à seção correspondente
                const targetSection = this.getAttribute('data-section');
                const targetElement = document.getElementById(targetSection);
                if (targetElement) {
                    targetElement.classList.add('active');
                    
                    // Scroll suave para o topo da seção
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    // Sistema de download com feedback
    function initDownloadSystem() {
        downloadBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                
                const btnId = this.id;
                const btnText = this.querySelector('.btn-text');
                const originalText = btnText.textContent;
                
                // Adiciona classe de loading
                this.classList.add('loading');
                btnText.textContent = 'Preparando download...';
                
                // Simula processo de download
                setTimeout(() => {
                    if (btnId === 'gc-station-download') {
                        // Redireciona diretamente para o download do Google Drive
                        window.open('https://drive.usercontent.google.com/download?id=1ou3om1gxbgIVpyiSw6gCfXqWaYTNVdoc&export=download&authuser=0&confirm=t&uuid=1a3ce92e-084f-40ff-9fe0-564ca5d99993&at=AKSUxGOAmqqxxDJ4DskHNz2jGD5M%3A1761372970165', '_blank');
                        showNotification('Iniciando download do GC Station...', 'success');
                    } else if (btnId === 'roms-download') {
                        // Redireciona diretamente para o download das ROMs
                        window.open('https://drive.usercontent.google.com/download?id=1iczpjc8KVKVH3yvFcT3Dw-Mhm5Yd-VAH&export=download&authuser=0&confirm=t&uuid=ce6c715f-c7aa-4920-af1a-79be8df5172c&at=AKSUxGNDXIUUoFA-4PTTp1NG1qHB%3A1761377384810', '_blank');
                        showNotification('Iniciando download das ROMs...', 'success');
                    }
                    
                    // Remove loading
                    this.classList.remove('loading');
                    btnText.textContent = originalText;
                }, 1500);
            });
        });
    }
    
    // Modal de download
    function showDownloadModal(title, url) {
        // Cria modal
        const modal = document.createElement('div');
        modal.className = 'download-modal';
        modal.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>Download: ${title}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-body">
                        <p>O link de download será configurado em breve.</p>
                        <p><strong>URL temporária:</strong> ${url}</p>
                        <div class="modal-actions">
                            <button class="btn-secondary" onclick="this.closest('.download-modal').remove()">Fechar</button>
                            <button class="btn-primary" onclick="window.open('${url}', '_blank')">Abrir Link</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Adiciona estilos do modal
        const modalStyles = `
            <style>
                .download-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    z-index: 10000;
                    animation: fadeIn 0.3s ease-in-out;
                }
                
                .modal-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    padding: 20px;
                }
                
                .modal-content {
                    background: var(--bg-card);
                    border-radius: 16px;
                    border: 1px solid rgba(59, 130, 246, 0.3);
                    max-width: 500px;
                    width: 100%;
                    max-height: 90vh;
                    overflow-y: auto;
                    animation: slideIn 0.3s ease-out;
                }
                
                .modal-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 1.5rem;
                    border-bottom: 1px solid rgba(59, 130, 246, 0.2);
                }
                
                .modal-header h3 {
                    font-family: 'Orbitron', monospace;
                    color: var(--secondary-blue);
                    margin: 0;
                }
                
                .modal-close {
                    background: none;
                    border: none;
                    color: var(--text-muted);
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: var(--transition-fast);
                }
                
                .modal-close:hover {
                    background: rgba(59, 130, 246, 0.1);
                    color: var(--text-primary);
                }
                
                .modal-body {
                    padding: 1.5rem;
                }
                
                .modal-body p {
                    color: var(--text-secondary);
                    margin-bottom: 1rem;
                    line-height: 1.6;
                }
                
                .modal-actions {
                    display: flex;
                    gap: 1rem;
                    margin-top: 2rem;
                    justify-content: flex-end;
                }
                
                .btn-primary, .btn-secondary {
                    padding: 0.75rem 1.5rem;
                    border-radius: 8px;
                    border: none;
                    font-weight: 600;
                    cursor: pointer;
                    transition: var(--transition-normal);
                }
                
                .btn-primary {
                    background: var(--gradient-primary);
                    color: var(--text-primary);
                }
                
                .btn-secondary {
                    background: var(--bg-secondary);
                    color: var(--text-secondary);
                    border: 1px solid rgba(59, 130, 246, 0.3);
                }
                
                .btn-primary:hover, .btn-secondary:hover {
                    transform: translateY(-2px);
                    box-shadow: var(--shadow-md);
                }
                
                @keyframes slideIn {
                    from {
                        opacity: 0;
                        transform: translateY(-50px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            </style>
        `;
        
        // Adiciona estilos se não existirem
        if (!document.querySelector('#modal-styles')) {
            const styleElement = document.createElement('div');
            styleElement.id = 'modal-styles';
            styleElement.innerHTML = modalStyles;
            document.head.appendChild(styleElement);
        }
        
        // Adiciona modal ao body
        document.body.appendChild(modal);
        
        // Fecha modal ao clicar no overlay
        modal.querySelector('.modal-overlay').addEventListener('click', function(e) {
            if (e.target === this) {
                modal.remove();
            }
        });
        
        // Fecha modal ao clicar no X
        modal.querySelector('.modal-close').addEventListener('click', function() {
            modal.remove();
        });
        
        // Fecha modal com ESC
        const handleEsc = function(e) {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEsc);
            }
        };
        document.addEventListener('keydown', handleEsc);
    }
    
    // Efeitos de scroll e animações
    function initScrollEffects() {
        // Header transparente no scroll
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', function() {
            const currentScrollY = window.scrollY;
            const header = document.querySelector('.header');
            
            if (currentScrollY > 100) {
                header.style.background = 'rgba(15, 23, 42, 0.98)';
            } else {
                header.style.background = 'rgba(15, 23, 42, 0.95)';
            }
            
            lastScrollY = currentScrollY;
        });
        
        // Animação de elementos ao entrar na viewport
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        // Observa elementos animáveis
        const animatedElements = document.querySelectorAll('.feature-card, .download-card, .update-item');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });
    }
    
    // Sistema de notificações
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Adiciona estilos da notificação
        const notificationStyles = `
            <style>
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    z-index: 10001;
                    max-width: 400px;
                    animation: slideInRight 0.3s ease-out;
                }
                
                .notification-content {
                    background: var(--bg-card);
                    border: 1px solid rgba(59, 130, 246, 0.3);
                    border-radius: 12px;
                    padding: 1rem;
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    box-shadow: var(--shadow-lg);
                }
                
                .notification-success .notification-content {
                    border-color: rgba(34, 197, 94, 0.3);
                }
                
                .notification-error .notification-content {
                    border-color: rgba(239, 68, 68, 0.3);
                }
                
                .notification-icon {
                    font-size: 1.2rem;
                }
                
                .notification-message {
                    flex: 1;
                    color: var(--text-secondary);
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: var(--text-muted);
                    cursor: pointer;
                    font-size: 1.2rem;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: var(--transition-fast);
                }
                
                .notification-close:hover {
                    background: rgba(59, 130, 246, 0.1);
                    color: var(--text-primary);
                }
                
                @keyframes slideInRight {
                    from {
                        opacity: 0;
                        transform: translateX(100%);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }
            </style>
        `;
        
        if (!document.querySelector('#notification-styles')) {
            const styleElement = document.createElement('div');
            styleElement.id = 'notification-styles';
            styleElement.innerHTML = notificationStyles;
            document.head.appendChild(styleElement);
        }
        
        document.body.appendChild(notification);
        
        // Remove notificação após 5 segundos
        setTimeout(() => {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Remove notificação ao clicar no X
        notification.querySelector('.notification-close').addEventListener('click', function() {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => notification.remove(), 300);
        });
    }
    
    // Efeitos de hover para cards
    function initCardEffects() {
        const cards = document.querySelectorAll('.feature-card, .download-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    // Sistema de tema (para futuras expansões)
    function initThemeSystem() {
        // Salva preferência do usuário
        const savedTheme = localStorage.getItem('gc-station-theme');
        if (savedTheme) {
            document.body.setAttribute('data-theme', savedTheme);
        }
        
        // Função para alternar tema (pode ser expandida no futuro)
        window.toggleTheme = function() {
            const currentTheme = document.body.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('gc-station-theme', newTheme);
            
            showNotification(`Tema alterado para ${newTheme === 'dark' ? 'escuro' : 'claro'}`, 'success');
        };
    }
    
    // Inicialização de todas as funcionalidades
    function init() {
        initNavigation();
        initDownloadSystem();
        initScrollEffects();
        initCardEffects();
        initThemeSystem();
        
        // Mostra notificação de boas-vindas
        setTimeout(() => {
            showNotification('Bem-vindo ao Game Center Station! 🎮', 'success');
        }, 1000);
        
        console.log('🎮 Game Center Station carregado com sucesso!');
    }
    
    // Inicializa tudo quando o DOM estiver pronto
    init();
    
    // Adiciona funcionalidades globais
    window.GCStation = {
        showNotification,
        showDownloadModal,
        toggleTheme: window.toggleTheme
    };
});
