// App State
let currentFilter = 'all';
let currentTopic = null;

// Color mapping
const categoryColors = {
    environment: '#00ff88',
    health: '#00d4ff',
    society: '#a855f7',
    security: '#ff6b35',
    digital: '#ffd93d'
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Hide loader after 2 seconds
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 2000);

    // Render all cards
    renderCards();

    // Setup event listeners
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update filter
            currentFilter = btn.dataset.category;
            renderCards();
        });
    });

    // Search box
    const searchBox = document.getElementById('searchBox');
    searchBox.addEventListener('input', (e) => {
        renderCards(e.target.value.toLowerCase());
    });

    // Modal close on background click
    const modal = document.getElementById('modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Render Cards
function renderCards(searchTerm = '') {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';

    // Filter topics
    let filteredTopics = topics.filter(topic => {
        const matchesFilter = currentFilter === 'all' || topic.category === currentFilter;
        const matchesSearch = topic.title.toLowerCase().includes(searchTerm) ||
            topic.stats.toLowerCase().includes(searchTerm);
        return matchesFilter && matchesSearch;
    });

    // Render cards
    filteredTopics.forEach(topic => {
        const card = createCard(topic);
        container.appendChild(card);
    });

    // Show message if no results
    if (filteredTopics.length === 0) {
        container.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-secondary);">
        <h2 style="font-size: 2rem; margin-bottom: 1rem;">🔍</h2>
        <p style="font-size: 1.2rem;">Sonuç bulunamadı</p>
        <p>Farklı bir arama terimi veya kategori deneyin</p>
      </div>
    `;
    }
}

// Create Card Element
function createCard(topic) {
    const card = document.createElement('div');
    card.className = 'card';
    card.style.setProperty('--card-color', categoryColors[topic.category]);

    card.innerHTML = `
    <span class="card-icon">${topic.icon}</span>
    <h3 class="card-title">${topic.title}</h3>
    ${topic.subtitle ? `<p style="font-size: 0.9rem; color: var(--text-secondary); margin-top: -0.5rem;">${topic.subtitle}</p>` : ''}
    <p class="card-category">${topic.categoryName}</p>
    <p class="card-preview">${topic.stats}</p>
  `;

    card.addEventListener('click', () => openModal(topic));

    return card;
}

// Open Modal
function openModal(topic) {
    currentTopic = topic;
    const modal = document.getElementById('modal');
    const color = categoryColors[topic.category];

    // Set modal color
    modal.style.setProperty('--modal-color', color);

    // Set content
    document.getElementById('modalIcon').textContent = topic.icon;
    document.getElementById('modalTitle').textContent = topic.title;
    document.getElementById('modalCategory').textContent = topic.categoryName;
    document.getElementById('modalStats').textContent = topic.stats;

    // Set ways
    const waysList = document.getElementById('modalWays');
    waysList.innerHTML = '';
    topic.ways.forEach(way => {
        const li = document.createElement('li');
        li.textContent = way;
        waysList.appendChild(li);
    });

    // Set SVG animation
    const svgContainer = document.getElementById('svgAnimation');
    svgContainer.innerHTML = getSVGAnimation(topic.id, color);

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentTopic = null;
}

// Smooth scroll for hero indicator
document.addEventListener('DOMContentLoaded', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.getElementById('controls').scrollIntoView({ behavior: 'smooth' });
        });
    }
});
