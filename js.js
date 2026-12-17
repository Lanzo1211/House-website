const properties = [
  {
    id: 1,
    title: "Modern G+2 Luxury Villa",
    location: "Bole Japan, Addis Ababa",
    price: "42,000,000 ETB",
    type: "sale",
    beds: 5,
    baths: 4,
    area: "450 m²",
    image: "https://unsplash.com",
    description: "Spacious contemporary villa featuring a landscaped garden, modern fitted kitchen, maid's quarters, and parking for 3 cars."
  },
  {
    id: 2,
    title: "Panoramic Sky Apartment",
    location: "Kazanchis, Addis Ababa",
    price: "145,000 ETB / mo",
    type: "rent",
    beds: 3,
    baths: 3,
    area: "210 m²",
    image: "https://unsplash.com",
    description: "Fully furnished executive apartment with 24/7 backup generator, high-speed elevator, gym access, and city skyline views."
  },
  {
    id: 3,
    title: "Sunlit Family Townhouse",
    location: "CMC Sunshine, Addis Ababa",
    price: "26,500,000 ETB",
    type: "sale",
    beds: 4,
    baths: 3,
    area: "300 m²",
    image: "https://unsplash.com",
    description: "Located in a secure gated community with wide paved roads, children's play area, and reliable water reserve."
  },
  {
    id: 4,
    title: "Cozy Garden Studio & Loft",
    location: "Sarbet, Addis Ababa",
    price: "65,000 ETB / mo",
    type: "rent",
    beds: 2,
    baths: 2,
    area: "135 m²",
    image: "https://unsplash.com",
    description: "Quiet, bright residence within walking distance of international cafes, supermarkets, and diplomatic offices."
  },
  {
    id: 5,
    title: "Executive Duplex Penthouse",
    location: "Bole Medhanialem, Addis Ababa",
    price: "35,000,000 ETB",
    type: "sale",
    beds: 4,
    baths: 4,
    area: "340 m²",
    image: "https://unsplash.com",
    description: "Two-level penthouse with private rooftop terrace, floor-to-ceiling windows, and underground parking."
  },
  {
    id: 6,
    title: "Minimalist Suburban Home",
    location: "Summit Safari, Addis Ababa",
    price: "85,000 ETB / mo",
    type: "rent",
    beds: 3,
    baths: 2,
    area: "240 m²",
    image: "https://unsplash.com",
    description: "Freshly built home in a peaceful neighborhood with a private courtyard and modern finishes."
  }
];

let currentFilter = 'all';
let selectedPropertyTitle = '';

function renderProperties(list) {
  const grid = document.getElementById('property-grid');
  if (!list.length) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #64748b;">No properties match your search.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="card" onclick="openModal(${p.id})">
      <div class="card-img-wrap">
        <span class="card-tag ${p.type}">${p.type === 'sale' ? 'For Sale' : 'For Rent'}</span>
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="price">${p.price}</div>
        <h3>${p.title}</h3>
        <p class="location">📍 ${p.location}</p>
        <div class="specs">
          <span>🛏️ ${p.beds} Beds</span>
          <span>🛁 ${p.baths} Baths</span>
          <span>📐 ${p.area}</span>
        </div>
      </div>
    </article>
  `).join('');
}

function setFilter(type, btn) {
  currentFilter = type;
  document.getElementById('type-filter').value = type;
  document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filterProperties();
}

function filterProperties() {
  const query = document.getElementById('search-input').value.toLowerCase().trim();
  const dropdownType = document.getElementById('type-filter').value;
  currentFilter = dropdownType;

  const filtered = properties.filter(p => {
    const matchesType = currentFilter === 'all' || p.type === currentFilter;
    const matchesQuery = p.title.toLowerCase().includes(query) || p.location.toLowerCase().includes(query);
    return matchesType && matchesQuery;
  });

  renderProperties(filtered);
}

function openModal(id) {
  const p = properties.find(item => item.id === id);
  if (!p) return;

  selectedPropertyTitle = p.title;
  const tagEl = document.getElementById('modal-tag');
  tagEl.textContent = p.type === 'sale' ? 'For Sale' : 'For Rent';
  tagEl.className = `card-tag ${p.type}`;

  document.getElementById('modal-img').src = p.image;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-location').textContent = `📍 ${p.location}`;
  document.getElementById('modal-price').textContent = p.price;
  document.getElementById('modal-specs').innerHTML = `
    <span>🛏️ ${p.beds} Beds</span>
    <span>🛁 ${p.baths} Baths</span>
    <span>📐 ${p.area}</span>
  `;
  document.getElementById('modal-desc').textContent = p.description;
  document.getElementById('property-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('property-modal').classList.add('hidden');
}

function inquireFromModal() {
  closeModal();
  document.getElementById('client-property').value = selectedPropertyTitle;
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  document.getElementById('client-name').focus();
}

function submitInquiry(event) {
  event.preventDefault();
  const name = document.getElementById('client-name').value.trim();
  const feedback = document.getElementById('form-feedback');
  feedback.textContent = `Thank you, ${name}! Our agent will contact you shortly to confirm your viewing.`;
  event.target.reset();
}

document.getElementById('search-input').addEventListener('input', filterProperties);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

renderProperties(properties);
