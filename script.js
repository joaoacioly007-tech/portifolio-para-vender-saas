import projetos from './dados.js';

// Mantém apenas o efeito do mouse
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    document.body.style.setProperty('--x', x + '%');
    document.body.style.setProperty('--y', y + '%');
});

const container = document.getElementById('vitrine-projetos');

function renderizarTodos() {
    container.innerHTML = '';
    
    projetos.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.style.animation = `fadeIn 0.6s ease forwards ${index * 0.1}s`;
        card.style.opacity = '0';
        
        card.innerHTML = `
            <div>
                <span style="font-size: 10px; color: var(--accent-cyan); font-weight: 800; text-transform: uppercase; letter-spacing: 1px;">${p.categoria}</span>
                <h3>${p.titulo}</h3>
                <p>${p.descricao}</p>
            </div>
            <div style="margin-top: 30px;">
                <a href="${p.linkDemo}" class="btn-demo">Explorar Sistema</a>
                <a href="https://wa.me/${p.whatsapp}?text=Quero saber mais sobre: ${p.titulo}" class="btn-zap">Consultar Detalhes</a>
            </div>
        `;
        container.appendChild(card);
    });
}

renderizarTodos();