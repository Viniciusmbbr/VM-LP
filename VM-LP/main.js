// Dados dos projetos: adicione novos objetos aqui para criar novos cards.
const projects = [
  { emoji: '💰', name: 'Fintrack', subtitle: 'Gestão financeira', description: 'Aplicação para gerenciamento e acompanhamento financeiro.', tags: ['Node.js', 'Express', 'Prisma', 'SQLite', 'Chart.js'], image: './assets/projects/fintrack.png', status: '✅ Concluído', size: 'regular' },
  { emoji: '💊', name: 'PharmacyERP', subtitle: 'Gestão farmacêutica', description: 'Produtos, estoque, lotes, clientes, fornecedores, vendas, dashboard e autenticação JWT.', tags: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'JavaScript', 'Chart.js'], image: './assets/projects/pharmacyerp.webp', status: 'Em destaque', size: 'featured' },
  { emoji: '🚗', name: 'CarCollision IoT', subtitle: 'Detecção inteligente de colisões', description: 'Simulação de sensores, comunicação MQTT, monitoramento em tempo real e dashboard.', tags: ['Python', 'MQTT', 'JavaScript', 'Docker'], image: './assets/projects/carcollision-iot.webp', status: '✅ Concluído', size: 'regular' },
  { emoji: '🎓', name: 'Class AI', subtitle: 'IA aplicada à educação', description: 'Sistema Inteligente de Diagnóstico da Aprendizagem (SIDA) para ajudar professores a identificar dificuldades dos alunos.', tags: ['IA', 'Hackathon'], image: './assets/projects/class-ai.webp', status: 'Hackathon', size: 'regular' }
];

const projectGrid = document.querySelector('#projects-grid');
projectGrid.innerHTML = projects.map((project, index) => `
  <article class="project-card ${project.size === 'featured' ? 'project-featured' : ''} reveal" style="--delay:${index * 80}ms" tabindex="0">
    <div class="project-image"><img src="${project.image}" alt="Capa do projeto ${project.name}" loading="lazy"><span class="image-fallback" aria-hidden="true">${project.emoji}</span><span class="project-status">${project.status}</span></div>
    <div class="project-content"><p class="project-kicker">${project.emoji} &nbsp;${project.subtitle}</p><h3>${project.name}</h3><p>${project.description}</p><div class="project-tags">${project.tags.map(tag => `<span>${tag}</span>`).join('')}</div><div class="project-links"><a href="#" aria-label="Ver demo de ${project.name}">Demo <span>↗</span></a><a href="#" aria-label="Ver código de ${project.name}">GitHub <span>↗</span></a></div></div>
  </article>`).join('');

// Menu mobile acessível.
const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#main-menu');
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
});
document.querySelectorAll('.nav-menu a').forEach(link => link.addEventListener('click', () => {
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
}));

// Rotação do papel no hero.
const roles = ['Front-end', 'Interfaces', 'Full Stack'];
const roleElement = document.querySelector('#rotating-role');
let roleIndex = 0;
setInterval(() => {
  roleElement.classList.add('is-changing');
  setTimeout(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.textContent = roles[roleIndex];
    roleElement.classList.remove('is-changing');
  }, 250);
}, 2000);

// Fallback para imagens ainda não fornecidas.
document.querySelectorAll('img').forEach(image => image.addEventListener('error', () => {
  image.hidden = true;
  image.parentElement.classList.add('has-fallback');
}));

// Reveal escalonado ao entrar na viewport.
const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach(item => revealObserver.observe(item));

// Link ativo conforme a seção visível.
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

// Cursor customizado somente em dispositivos com ponteiro preciso.
const cursor = document.querySelector('.cursor');
if (cursor && window.matchMedia('(pointer: fine)').matches) {
  window.addEventListener('pointermove', event => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
  document.querySelectorAll('a, button, .project-card').forEach(element => {
    element.addEventListener('mouseenter', () => cursor.classList.add('is-large'));
    element.addEventListener('mouseleave', () => cursor.classList.remove('is-large'));
  });
}

document.querySelector('#current-year').textContent = new Date().getFullYear();
