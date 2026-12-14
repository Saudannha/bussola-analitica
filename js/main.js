/* COMPORTAMENTO E INTERATIVIDADE DO PORTFÓLIO */

// 1. Atualiza o ano no rodapé automaticamente
const yearElement = document.getElementById('currentYear');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 2. Controle do menu mobile (abrir e fechar)
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Fecha o menu automaticamente ao clicar em qualquer link
    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('is-open');
            mobileToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// 3. Controle do Modal de Estudo de Caso
const modal = document.getElementById('caseModal');
const modalEyebrow = document.getElementById('modalEyebrow');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');

function openCaseModal(projectId) {
    // Verifica se o projeto existe no arquivo projects-data.js
    if (typeof caseStudies === 'undefined') return;
    const data = caseStudies[projectId];
    if (!data || !modal) return;

    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;

    const linksHtml = data.links
        .map(
            (item) =>
                `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${item.label}</a>`
        )
        .join('');

    modalBody.innerHTML = `
        <div class="case-block">
            <h4>1. Problema / Objetivo</h4>
            <p data-case-field="problem"></p>
        </div>
        <div class="case-block">
            <h4>2. Solução e Ferramentas</h4>
            <p data-case-field="solution"></p>
        </div>
        <div class="case-block">
            <h4>3. Desafios e Aprendizados</h4>
            <p data-case-field="challenges"></p>
        </div>
        <div class="case-block">
            <h4>4. Resultado / Links</h4>
            <p data-case-field="result"></p>
            <div class="modal-links">${linksHtml}</div>
        </div>
    `;

    const fields = {
        problem: data.problem,
        solution: data.solution,
        challenges: data.challenges,
        result: data.result
    };

    Object.entries(fields).forEach(([key, value]) => {
        const el = modalBody.querySelector(`[data-case-field="${key}"]`);
        if (el) {
            el.textContent = value ?? '';
        }
    });

    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeModalBtn.focus();
}

function closeCaseModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
}

if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeCaseModal);
}

// Fecha o modal ao clicar na área escura fora da janela
if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeCaseModal();
        }
    });
}

// Fecha o modal ao apertar a tecla ESC
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('is-open')) {
        closeCaseModal();
    }
});