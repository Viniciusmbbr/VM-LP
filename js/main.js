const translations = {
  'pt-BR': {
    'nav.projects': 'Projetos', 'nav.stack': 'Stack', 'nav.about': 'Sobre', 'nav.contact': 'Contato',
    'language.label': 'Escolher idioma', 'availability': 'Disponível para oportunidades',
    'hero.greeting': 'Olá, eu sou o',
    'hero.description': 'Crio produtos digitais funcionais, interfaces cuidadosas e experiências que aproximam pessoas da tecnologia.',
    'hero.projects': 'Ver projetos', 'hero.contact': 'Contato',
    'projects.eyebrow': 'Projetos selecionados', 'projects.title': 'Coisas que eu <em>construí.</em>',
    'stack.eyebrow': 'Ferramentas do dia a dia', 'stack.title': 'Minha <em>stack.</em>',
    'about.eyebrow': 'Um pouco mais', 'about.title': 'Sobre <em>mim.</em>',
    'contact.eyebrow': 'Entre em contato', 'contact.title': 'Vamos <em>conversar?</em>',
    'contact.description': 'Tem uma ideia, projeto ou oportunidade? Vou adorar ouvir sobre ela.',
    'footer.made': 'Feito com HTML, CSS e JavaScript.', 'footer.top': 'Voltar ao topo',
    'stack.cssjs': 'CSS e JavaScript', 'stack.pyfastapi': 'Python e FastAPI', 'stack.nodeexpress': 'Node.js e Express',
    'stack.database': 'Banco de dados e ORMs', 'stack.devops': 'DevOps e ferramentas',
    'about.p1': 'Sou desenvolvedor Full Stack com foco em front-end, apaixonado por transformar problemas em experiências digitais simples, úteis e bem construídas.',
    'about.p2': 'Atualmente, estou evoluindo meus conhecimentos como estagiário Full Stack na WS Soluções Web.',
    'about.city': 'Cidade', 'about.cityValue': 'Caruaru, PE, Brasil', 'about.education': 'Formação', 'about.current': 'Atualmente',
    'about.currentValue': 'Estagiário Full Stack\nWS Soluções Web', 'about.availability': 'Disponibilidade', 'about.available': '● Aberto a oportunidades',
    'project.demo': 'Demo', 'project.code': 'GitHub', 'project.image': 'Capa do projeto',
    roles: ['Front-end', 'Interfaces', 'Full Stack'],
    projects: [
      { emoji: '💰', name: 'Fintrack', subtitle: 'Gestão financeira', description: 'Aplicação para gerenciamento e acompanhamento financeiro.', status: '✅ Concluído' },
      { emoji: '💊', name: 'PharmacyERP', subtitle: 'Gestão farmacêutica', description: 'Produtos, estoque, lotes, clientes, fornecedores, vendas, dashboard e autenticação JWT.', status: 'Em destaque' },
      { emoji: '🚗', name: 'CarCollision IoT', subtitle: 'Detecção inteligente de colisões', description: 'Simulação de sensores, comunicação MQTT, monitoramento em tempo real e dashboard.', status: '✅ Concluído' },
      { emoji: '🎓', name: 'Class AI', subtitle: 'IA aplicada à educação', description: 'Sistema Inteligente de Diagnóstico da Aprendizagem (SIDA) para ajudar professores a identificar dificuldades dos alunos.', status: 'Hackathon' }
    ]
  },
  en: {
    'nav.projects': 'Projects', 'nav.stack': 'Stack', 'nav.about': 'About', 'nav.contact': 'Contact',
    'language.label': 'Choose language', 'availability': 'Available for opportunities',
    'hero.greeting': 'Hi, I am',
    'hero.description': 'I build functional digital products, thoughtful interfaces, and experiences that bring people closer to technology.',
    'hero.projects': 'View projects', 'hero.contact': 'Contact',
    'projects.eyebrow': 'Selected projects', 'projects.title': 'Things I <em>built.</em>',
    'stack.eyebrow': 'Everyday tools', 'stack.title': 'My <em>stack.</em>',
    'about.eyebrow': 'A little more', 'about.title': 'About <em>me.</em>',
    'contact.eyebrow': 'Get in touch', 'contact.title': 'Let\'s <em>talk?</em>',
    'contact.description': 'Have an idea, project, or opportunity? I would love to hear about it.',
    'footer.made': 'Built with HTML, CSS and JavaScript.', 'footer.top': 'Back to top',
    'stack.cssjs': 'CSS and JavaScript', 'stack.pyfastapi': 'Python and FastAPI', 'stack.nodeexpress': 'Node.js and Express',
    'stack.database': 'Databases and ORMs', 'stack.devops': 'DevOps and tools',
    'about.p1': 'I am a Full Stack developer focused on front-end development, passionate about turning problems into simple, useful, and well-crafted digital experiences.',
    'about.p2': 'I am currently growing my skills as a Full Stack intern at WS Soluções Web.',
    'about.city': 'City', 'about.cityValue': 'Caruaru, PE, Brazil', 'about.education': 'Education', 'about.current': 'Currently',
    'about.currentValue': 'Full Stack Intern\nWS Soluções Web', 'about.availability': 'Availability', 'about.available': '● Open to opportunities',
    'project.demo': 'Demo', 'project.code': 'GitHub', 'project.image': 'Cover of',
    roles: ['Front-end', 'Interfaces', 'Full Stack'],
    projects: [
      { emoji: '💰', name: 'Fintrack', subtitle: 'Financial management', description: 'Application for financial management and tracking.', status: '✅ Completed' },
      { emoji: '💊', name: 'PharmacyERP', subtitle: 'Pharmacy management', description: 'Products, inventory, batches, customers, suppliers, sales, dashboard, and JWT authentication.', status: 'Featured' },
      { emoji: '🚗', name: 'CarCollision IoT', subtitle: 'Smart collision detection', description: 'Sensor simulation, MQTT communication, real-time monitoring, and dashboard.', status: '✅ Completed' },
      { emoji: '🎓', name: 'Class AI', subtitle: 'AI applied to education', description: 'Intelligent Learning Diagnosis System (SIDA) to help teachers identify student difficulties.', status: 'Hackathon' }
    ]
  }
};

const projectData = [
  { tags: ['Node.js', 'Express', 'Prisma', 'SQLite', 'Chart.js'], image: './assets/projects/fintrack.png', size: 'regular' },
  { tags: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'JavaScript', 'Chart.js'], image: './assets/projects/pharmacyerp.webp', size: 'featured' },
  { tags: ['Python', 'MQTT', 'JavaScript', 'Docker'], image: './assets/projects/carcollision-iot.webp', size: 'regular' },
  { tags: ['IA', 'Hackathon'], image: './assets/projects/class-ai.webp', size: 'regular' }
];

const projectGrid = document.querySelector('#projects-grid');
let revealObserver;

function renderProjects(language) {
  const copy = translations[language];
  projectGrid.innerHTML = copy.projects.map((project, index) => {
    const data = projectData[index];
    return `
      <article class="project-card ${data.size === 'featured' ? 'project-featured' : ''} reveal" style="--delay:${index * 80}ms" tabindex="0">
        <div class="project-image"><img src="${data.image}" alt="${copy['project.image']} ${project.name}" loading="lazy"><span class="image-fallback" aria-hidden="true">${project.emoji}</span><span class="project-status">${project.status}</span></div>
        <div class="project-content"><p class="project-kicker">${project.emoji} &nbsp;${project.subtitle}</p><h3>${project.name}</h3><p>${project.description}</p><div class="project-tags">${data.tags.map(tag => `<span>${tag}</span>`).join('')}</div><div class="project-links"><a href="#" aria-label="${copy['project.demo']}: ${project.name}">${copy['project.demo']} <span>↗</span></a><a href="#" aria-label="${copy['project.code']}: ${project.name}">${copy['project.code']} <span>↗</span></a></div></div>
      </article>`;
  }).join('');
  projectGrid.querySelectorAll('img').forEach(image => image.addEventListener('error', () => {
    image.hidden = true;
    image.parentElement.classList.add('has-fallback');
  }));
  if (revealObserver) projectGrid.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));
}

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

// Seleção e aplicação de idioma.
const languageButtons = document.querySelectorAll('[data-language]');
const roleElement = document.querySelector('#rotating-role');
let roleIndex = 0;
let currentLanguage = localStorage.getItem('portfolio-language') || 'pt-BR';

function applyLanguage(language) {
  const copy = translations[language] || translations['pt-BR'];
  currentLanguage = translations[language] ? language : 'pt-BR';
  document.documentElement.lang = currentLanguage;
  localStorage.setItem('portfolio-language', currentLanguage);

  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    if (key.endsWith('.title')) element.innerHTML = copy[key];
    else if (key === 'about.currentValue') element.innerHTML = copy[key].replace('\n', '<br>');
    else element.textContent = copy[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(element => {
    element.setAttribute('aria-label', copy[element.dataset.i18nAria]);
  });
  languageButtons.forEach(button => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });

  roleIndex = 0;
  roleElement.textContent = copy.roles[0];
  renderProjects(currentLanguage);
}

languageButtons.forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.language)));

// Rotação do papel no hero.
setInterval(() => {
  roleElement.classList.add('is-changing');
  setTimeout(() => {
    const roles = translations[currentLanguage].roles;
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
revealObserver = new IntersectionObserver((entries, observer) => {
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
applyLanguage(currentLanguage);
