<<<<<<< HEAD
const STORAGE_KEY = "daniels_homes_listings_v1";

const defaultProperties = [
  {
    id: "3bed",
    beds: "3",
    title: "3 Bedroom Flat / Apartment",
    location: "No. 3 Osa Paul Street, Divine Home Estate, Off Higher Ground Estate, Sangotedo, Ajah, Lekki, Lagos",
    badge: "3 Bedroom",
    rent: "₦4,000,000",
    agency: "₦400,000",
    legalLabel: "Legal Fee",
    legal: "₦400,000",
    caution: "₦400,000",
    service: "₦500,000",
    total: "₦5,700,000",
    cover: "1000101405.jpg",
    photos: [
      { src: "1000101405.jpg", label: "Front Exterior & Balcony" },
      { src: "1000101390.jpg", label: "Living Room View 1" },
      { src: "1000101393.jpg", label: "Living Room View 2" },
      { src: "1000101391.jpg", label: "Living Room View 3" },
      { src: "1000101394.jpg", label: "Living Room View 4" },
      { src: "1000101407.jpg", label: "Living Room View 5" },
      { src: "1000101387.jpg", label: "Bedroom with Wardrobe 1" },
      { src: "1000101388.jpg", label: "Bedroom View 2" },
      { src: "1000101389.jpg", label: "Bedroom with Wardrobe 3" },
      { src: "1000101406.jpg", label: "Bathroom Rain Shower" },
      { src: "1000101403.jpg", label: "Toilet, Sink & Water Heater" },
      { src: "1000101396.jpg", label: "Kitchen View 1" },
      { src: "1000101397.jpg", label: "Kitchen View 2" },
      { src: "1000101402.jpg", label: "Compound Walkway & Water Tank" },
      { src: "assets/3bed-15.jpg", label: "Additional Photo" },
      { src: "assets/3bed-16.jpg", label: "Additional Photo" }
    ]
  },
  {
    id: "2bed",
    beds: "2",
    title: "2 Bedroom Flat / Apartment",
    location: "Regent Park Estate, Oribanwa Phase 2, Ibeju-Lekki, Lagos",
    badge: "2 Bedroom",
    rent: "₦2,500,000",
    agency: "₦250,000",
    legalLabel: "Agreement / Legal",
    legal: "₦250,000",
    caution: "₦250,000",
    service: "₦500,000",
    total: "₦3,750,000",
    cover: "1000101438.jpg",
    photos: [
      { src: "1000101438.jpg", label: "Living Room & Recessed Ceiling" },
      { src: "1000101437.jpg", label: "Living Room Window View" },
      { src: "1000101431.jpg", label: "Living Room Ceiling & Door" },
      { src: "1000101436.jpg", label: "Bedroom with Wardrobe 1" },
      { src: "1000101432.jpg", label: "Bedroom with Wardrobe 2" },
      { src: "1000101439.jpg", label: "Glass Shower & Sink" },
      { src: "1000101433.jpg", label: "Rain Shower Close-Up" },
      { src: "1000101434.jpg", label: "Glass Shower Stall" },
      { src: "1000101435.jpg", label: "Toilet & Pedestal Sink" },
      { src: "1000101440.jpg", label: "Kitchen Cabinets & Sink" },
      { src: "assets/2bed-11.jpg", label: "Additional Photo" },
      { src: "assets/2bed-12.jpg", label: "Additional Photo" },
      { src: "assets/2bed-13.jpg", label: "Additional Photo" },
      { src: "assets/2bed-14.jpg", label: "Additional Photo" },
      { src: "assets/2bed-15.jpg", label: "Additional Photo" },
      { src: "assets/2bed-16.jpg", label: "Additional Photo" }
    ]
  },
  {
    id: "1bed",
    beds: "1",
    title: "1 Bedroom Flat / Apartment (Self-Contained)",
    location: "Oribanwa Phase 2, Ibeju-Lekki, Lagos",
    badge: "1 Bedroom",
    rent: "₦1,800,000",
    agency: "₦180,000",
    legalLabel: "Agreement Fee",
    legal: "₦180,000",
    caution: "₦300,000",
    service: "₦500,000",
    total: "₦2,960,000",
    cover: "1000101418.jpg",
    photos: [
      { src: "1000101418.jpg", label: "Parlor & Window View" },
      { src: "1000101415.jpg", label: "Parlor Ceiling & Doors" },
      { src: "1000101426.jpg", label: "Bedroom with Wardrobe 1" },
      { src: "1000101425.jpg", label: "Bedroom View 2" },
      { src: "1000101424.jpg", label: "Bedroom with Windows" },
      { src: "1000101413.jpg", label: "Bedroom Wardrobe & Doors" },
      { src: "1000101414.jpg", label: "Bedroom Looking to Parlor" },
      { src: "1000101419.jpg", label: "Toilet, Sink & Water Heater" },
      { src: "1000101417.jpg", label: "Glass Shower Enclosure" },
      { src: "1000101420.jpg", label: "Rain Shower Detail" },
      { src: "1000101423.jpg", label: "Kitchen Cabinets & Door" },
      { src: "1000101422.jpg", label: "Kitchen Sink & Window" },
      { src: "1000101416.jpg", label: "Double Kitchen Sink" },
      { src: "1000101412.jpg", label: "Compound Driveway & Water Tower" },
      { src: "1000100249.png", label: "Building Exterior & Gate" },
      { src: "assets/1bed-16.jpg", label: "Additional Photo" }
    ]
  }
];

function loadProperties() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(defaultProperties));
}

let properties = loadProperties();
let currentFilter = 'all';

function switchSection(id) {
  document.querySelectorAll('.section-view').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelector(`.pill-btn[data-target="${id}"]`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateUnitSelect() {
  const select = document.getElementById('inqUnit');
  if (!select) return;
  select.innerHTML = properties.map(p =>
    `<option value="${p.title} (${p.total})">${p.title} (${p.total})</option>`
  ).join('');
}

function renderListings(filter = currentFilter) {
  currentFilter = filter;
  const container = document.getElementById('listingsContainer');
  const items = filter === 'all' ? properties : properties.filter(p => p.beds === filter);
  container.innerHTML = items.map(p => `
    <article class="property-card">
      <div class="property-thumb">
        <img src="${p.cover}" alt="${p.title}" onerror="this.onerror=null;this.src='1000100249.png'" />
        <span class="property-badge">${p.badge}</span>
      </div>
      <div class="property-body">
        <h3 class="property-title">${p.title}</h3>
        <div class="property-location">${p.location}</div>
        <div class="fee-grid">
          <div class="fee-box"><div class="fee-label">Annual Rent</div><div class="fee-val">${p.rent}</div></div>
          <div class="fee-box"><div class="fee-label">Agency Fee</div><div class="fee-val">${p.agency}</div></div>
          <div class="fee-box"><div class="fee-label">${p.legalLabel}</div><div class="fee-val">${p.legal}</div></div>
          <div class="fee-box"><div class="fee-label">Caution Fee</div><div class="fee-val">${p.caution}</div></div>
          <div class="fee-box"><div class="fee-label">Service Charge</div><div class="fee-val">${p.service}</div></div>
          <div class="fee-box total"><div class="fee-label">Total Package</div><div class="fee-val">${p.total}</div></div>
        </div>
        <div class="card-actions">
          <button class="btn btn-slate" onclick="openGallery('${p.id}')">View Photos</button>
          <a class="btn btn-lime" href="https://wa.me/2348062217777?text=${encodeURIComponent('Hello Daniels Homes Limited, I am interested in the ' + p.title + ' (' + p.total + ').')}" target="_blank" rel="noopener noreferrer">WhatsApp Inquiry</a>
        </div>
      </div>
    </article>
  `).join('');
  updateUnitSelect();
}

function filterBedrooms(val, btn) {
  btn.parentElement.querySelectorAll('.chip-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderListings(val);
}

function openGallery(id) {
  const prop = properties.find(p => p.id === id);
  if (!prop) return;
  document.getElementById('galleryTitle').textContent = `${prop.title} — Photo Gallery`;
  document.getElementById('galleryGrid').innerHTML = prop.photos.map(ph => `
    <div class="gallery-slot">
      <img src="${ph.src}" alt="${ph.label}" onerror="this.onerror=null;this.src='1000100249.png'" />
      <div class="gallery-caption">${ph.label}</div>
    </div>
  `).join('');
  document.getElementById('galleryModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function submitInquiry(e) {
  e.preventDefault();
  const name = document.getElementById('inqName').value.trim();
  const phone = document.getElementById('inqPhone').value.trim();
  const unit = document.getElementById('inqUnit').value;
  const msg = document.getElementById('inqMsg').value.trim();
  const text = `Hello Daniels Homes Limited,%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AUnit: ${encodeURIComponent(unit)}%0AMessage: ${encodeURIComponent(msg)}`;
  window.open(`https://wa.me/2348062217777?text=${text}`, '_blank', 'noopener,noreferrer');
}

function openAdmin() {
  document.getElementById('adminModal').classList.add('open');
  document.getElementById('adminSaveMsg').style.display = 'none';
}

function escapeAttr(val) {
  return String(val || '').replace(/"/g, '&quot;');
}

function renderAdminEditor() {
  const container = document.getElementById('adminEditorList');
  container.innerHTML = properties.map((p, idx) => `
    <div class="admin-unit-card" data-index="${idx}">
      <h4>Unit ${idx + 1}: ${p.title}</h4>
      <div class="admin-fields-grid">
        <div class="form-group">
          <label>Property Title</label>
          <input type="text" class="form-control" data-field="title" value="${escapeAttr(p.title)}" />
        </div>
        <div class="form-group">
          <label>Badge / Status</label>
          <input type="text" class="form-control" data-field="badge" value="${escapeAttr(p.badge)}" />
        </div>
        <div class="form-group span-full">
          <label>Location</label>
          <input type="text" class="form-control" data-field="location" value="${escapeAttr(p.location)}" />
        </div>
        <div class="form-group">
          <label>Annual Rent</label>
          <input type="text" class="form-control" data-field="rent" value="${escapeAttr(p.rent)}" />
        </div>
        <div class="form-group">
          <label>Agency Fee</label>
          <input type="text" class="form-control" data-field="agency" value="${escapeAttr(p.agency)}" />
        </div>
        <div class="form-group">
          <label>Legal / Agreement Label</label>
          <input type="text" class="form-control" data-field="legalLabel" value="${escapeAttr(p.legalLabel)}" />
        </div>
        <div class="form-group">
          <label>Legal / Agreement Fee</label>
          <input type="text" class="form-control" data-field="legal" value="${escapeAttr(p.legal)}" />
        </div>
        <div class="form-group">
          <label>Caution Fee</label>
          <input type="text" class="form-control" data-field="caution" value="${escapeAttr(p.caution)}" />
        </div>
        <div class="form-group">
          <label>Service Charge</label>
          <input type="text" class="form-control" data-field="service" value="${escapeAttr(p.service)}" />
        </div>
        <div class="form-group span-full">
          <label>Total Package</label>
          <input type="text" class="form-control" data-field="total" value="${escapeAttr(p.total)}" />
        </div>
      </div>
    </div>
  `).join('');
}

function loginAdmin() {
  const pass = document.getElementById('adminPass').value;
  if (pass === 'DanielsAdmin2026') {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    document.getElementById('adminErr').style.display = 'none';
    renderAdminEditor();
  } else {
    document.getElementById('adminErr').style.display = 'block';
  }
}

function saveAdminChanges() {
  const cards = document.querySelectorAll('#adminEditorList .admin-unit-card');
  cards.forEach(card => {
    const idx = parseInt(card.getAttribute('data-index'), 10);
    card.querySelectorAll('input[data-field]').forEach(input => {
      const field = input.getAttribute('data-field');
      properties[idx][field] = input.value.trim();
    });
  });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (e) {}
  renderListings(currentFilter);
  renderAdminEditor();
  const msg = document.getElementById('adminSaveMsg');
  msg.textContent = '✓ Changes saved and updated live on the site!';
  msg.style.display = 'block';
}

function resetAdminDefaults() {
  properties = JSON.parse(JSON.stringify(defaultProperties));
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  renderListings(currentFilter);
  renderAdminEditor();
  const msg = document.getElementById('adminSaveMsg');
  msg.textContent = '↺ Restored all listings to default.';
  msg.style.display = 'block';
}

renderListings();
=======
const STORAGE_KEY = "daniels_homes_listings_v1";

const defaultProperties = [
  {
    id: "3bed",
    beds: "3",
    title: "3 Bedroom Flat / Apartment",
    location: "No. 3 Osa Paul Street, Divine Home Estate, Off Higher Ground Estate, Sangotedo, Ajah, Lekki, Lagos",
    badge: "3 Bedroom",
    rent: "₦4,000,000",
    agency: "₦400,000",
    legalLabel: "Legal Fee",
    legal: "₦400,000",
    caution: "₦400,000",
    service: "₦500,000",
    total: "₦5,700,000",
    cover: "1000101405.jpg",
    photos: [
      { src: "1000101405.jpg", label: "Front Exterior & Balcony" },
      { src: "1000101390.jpg", label: "Living Room View 1" },
      { src: "1000101393.jpg", label: "Living Room View 2" },
      { src: "1000101391.jpg", label: "Living Room View 3" },
      { src: "1000101394.jpg", label: "Living Room View 4" },
      { src: "1000101407.jpg", label: "Living Room View 5" },
      { src: "1000101387.jpg", label: "Bedroom with Wardrobe 1" },
      { src: "1000101388.jpg", label: "Bedroom View 2" },
      { src: "1000101389.jpg", label: "Bedroom with Wardrobe 3" },
      { src: "1000101406.jpg", label: "Bathroom Rain Shower" },
      { src: "1000101403.jpg", label: "Toilet, Sink & Water Heater" },
      { src: "1000101396.jpg", label: "Kitchen View 1" },
      { src: "1000101397.jpg", label: "Kitchen View 2" },
      { src: "1000101402.jpg", label: "Compound Walkway & Water Tank" },
      { src: "assets/3bed-15.jpg", label: "Additional Photo" },
      { src: "assets/3bed-16.jpg", label: "Additional Photo" }
    ]
  },
  {
    id: "2bed",
    beds: "2",
    title: "2 Bedroom Flat / Apartment",
    location: "Regent Park Estate, Oribanwa Phase 2, Ibeju-Lekki, Lagos",
    badge: "2 Bedroom",
    rent: "₦2,500,000",
    agency: "₦250,000",
    legalLabel: "Agreement / Legal",
    legal: "₦250,000",
    caution: "₦250,000",
    service: "₦500,000",
    total: "₦3,750,000",
    cover: "1000101438.jpg",
    photos: [
      { src: "1000101438.jpg", label: "Living Room & Recessed Ceiling" },
      { src: "1000101437.jpg", label: "Living Room Window View" },
      { src: "1000101431.jpg", label: "Living Room Ceiling & Door" },
      { src: "1000101436.jpg", label: "Bedroom with Wardrobe 1" },
      { src: "1000101432.jpg", label: "Bedroom with Wardrobe 2" },
      { src: "1000101439.jpg", label: "Glass Shower & Sink" },
      { src: "1000101433.jpg", label: "Rain Shower Close-Up" },
      { src: "1000101434.jpg", label: "Glass Shower Stall" },
      { src: "1000101435.jpg", label: "Toilet & Pedestal Sink" },
      { src: "1000101440.jpg", label: "Kitchen Cabinets & Sink" },
      { src: "assets/2bed-11.jpg", label: "Additional Photo" },
      { src: "assets/2bed-12.jpg", label: "Additional Photo" },
      { src: "assets/2bed-13.jpg", label: "Additional Photo" },
      { src: "assets/2bed-14.jpg", label: "Additional Photo" },
      { src: "assets/2bed-15.jpg", label: "Additional Photo" },
      { src: "assets/2bed-16.jpg", label: "Additional Photo" }
    ]
  },
  {
    id: "1bed",
    beds: "1",
    title: "1 Bedroom Flat / Apartment (Self-Contained)",
    location: "Oribanwa Phase 2, Ibeju-Lekki, Lagos",
    badge: "1 Bedroom",
    rent: "₦1,800,000",
    agency: "₦180,000",
    legalLabel: "Agreement Fee",
    legal: "₦180,000",
    caution: "₦300,000",
    service: "₦500,000",
    total: "₦2,960,000",
    cover: "1000101418.jpg",
    photos: [
      { src: "1000101418.jpg", label: "Parlor & Window View" },
      { src: "1000101415.jpg", label: "Parlor Ceiling & Doors" },
      { src: "1000101426.jpg", label: "Bedroom with Wardrobe 1" },
      { src: "1000101425.jpg", label: "Bedroom View 2" },
      { src: "1000101424.jpg", label: "Bedroom with Windows" },
      { src: "1000101413.jpg", label: "Bedroom Wardrobe & Doors" },
      { src: "1000101414.jpg", label: "Bedroom Looking to Parlor" },
      { src: "1000101419.jpg", label: "Toilet, Sink & Water Heater" },
      { src: "1000101417.jpg", label: "Glass Shower Enclosure" },
      { src: "1000101420.jpg", label: "Rain Shower Detail" },
      { src: "1000101423.jpg", label: "Kitchen Cabinets & Door" },
      { src: "1000101422.jpg", label: "Kitchen Sink & Window" },
      { src: "1000101416.jpg", label: "Double Kitchen Sink" },
      { src: "1000101412.jpg", label: "Compound Driveway & Water Tower" },
      { src: "1000100249.png", label: "Building Exterior & Gate" },
      { src: "assets/1bed-16.jpg", label: "Additional Photo" }
    ]
  }
];

function loadProperties() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(defaultProperties));
}

let properties = loadProperties();
let currentFilter = 'all';

function switchSection(id) {
  document.querySelectorAll('.section-view').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelector(`.pill-btn[data-target="${id}"]`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateUnitSelect() {
  const select = document.getElementById('inqUnit');
  if (!select) return;
  select.innerHTML = properties.map(p =>
    `<option value="${p.title} (${p.total})">${p.title} (${p.total})</option>`
  ).join('');
}

function renderListings(filter = currentFilter) {
  currentFilter = filter;
  const container = document.getElementById('listingsContainer');
  const items = filter === 'all' ? properties : properties.filter(p => p.beds === filter);
  container.innerHTML = items.map(p => `
    <article class="property-card">
      <div class="property-thumb">
        <img src="${p.cover}" alt="${p.title}" onerror="this.onerror=null;this.src='1000100249.png'" />
        <span class="property-badge">${p.badge}</span>
      </div>
      <div class="property-body">
        <h3 class="property-title">${p.title}</h3>
        <div class="property-location">${p.location}</div>
        <div class="fee-grid">
          <div class="fee-box"><div class="fee-label">Annual Rent</div><div class="fee-val">${p.rent}</div></div>
          <div class="fee-box"><div class="fee-label">Agency Fee</div><div class="fee-val">${p.agency}</div></div>
          <div class="fee-box"><div class="fee-label">${p.legalLabel}</div><div class="fee-val">${p.legal}</div></div>
          <div class="fee-box"><div class="fee-label">Caution Fee</div><div class="fee-val">${p.caution}</div></div>
          <div class="fee-box"><div class="fee-label">Service Charge</div><div class="fee-val">${p.service}</div></div>
          <div class="fee-box total"><div class="fee-label">Total Package</div><div class="fee-val">${p.total}</div></div>
        </div>
        <div class="card-actions">
          <button class="btn btn-slate" onclick="openGallery('${p.id}')">View Photos</button>
          <a class="btn btn-lime" href="https://wa.me/2348062217777?text=${encodeURIComponent('Hello Daniels Homes Limited, I am interested in the ' + p.title + ' (' + p.total + ').')}" target="_blank" rel="noopener noreferrer">WhatsApp Inquiry</a>
        </div>
      </div>
    </article>
  `).join('');
  updateUnitSelect();
}

function filterBedrooms(val, btn) {
  btn.parentElement.querySelectorAll('.chip-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderListings(val);
}

function openGallery(id) {
  const prop = properties.find(p => p.id === id);
  if (!prop) return;
  document.getElementById('galleryTitle').textContent = `${prop.title} — Photo Gallery`;
  document.getElementById('galleryGrid').innerHTML = prop.photos.map(ph => `
    <div class="gallery-slot">
      <img src="${ph.src}" alt="${ph.label}" onerror="this.onerror=null;this.src='1000100249.png'" />
      <div class="gallery-caption">${ph.label}</div>
    </div>
  `).join('');
  document.getElementById('galleryModal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function submitInquiry(e) {
  e.preventDefault();
  const name = document.getElementById('inqName').value.trim();
  const phone = document.getElementById('inqPhone').value.trim();
  const unit = document.getElementById('inqUnit').value;
  const msg = document.getElementById('inqMsg').value.trim();
  const text = `Hello Daniels Homes Limited,%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AUnit: ${encodeURIComponent(unit)}%0AMessage: ${encodeURIComponent(msg)}`;
  window.open(`https://wa.me/2348062217777?text=${text}`, '_blank', 'noopener,noreferrer');
}

function openAdmin() {
  document.getElementById('adminModal').classList.add('open');
  document.getElementById('adminSaveMsg').style.display = 'none';
}

function escapeAttr(val) {
  return String(val || '').replace(/"/g, '&quot;');
}

function renderAdminEditor() {
  const container = document.getElementById('adminEditorList');
  container.innerHTML = properties.map((p, idx) => `
    <div class="admin-unit-card" data-index="${idx}">
      <h4>Unit ${idx + 1}: ${p.title}</h4>
      <div class="admin-fields-grid">
        <div class="form-group">
          <label>Property Title</label>
          <input type="text" class="form-control" data-field="title" value="${escapeAttr(p.title)}" />
        </div>
        <div class="form-group">
          <label>Badge / Status</label>
          <input type="text" class="form-control" data-field="badge" value="${escapeAttr(p.badge)}" />
        </div>
        <div class="form-group span-full">
          <label>Location</label>
          <input type="text" class="form-control" data-field="location" value="${escapeAttr(p.location)}" />
        </div>
        <div class="form-group">
          <label>Annual Rent</label>
          <input type="text" class="form-control" data-field="rent" value="${escapeAttr(p.rent)}" />
        </div>
        <div class="form-group">
          <label>Agency Fee</label>
          <input type="text" class="form-control" data-field="agency" value="${escapeAttr(p.agency)}" />
        </div>
        <div class="form-group">
          <label>Legal / Agreement Label</label>
          <input type="text" class="form-control" data-field="legalLabel" value="${escapeAttr(p.legalLabel)}" />
        </div>
        <div class="form-group">
          <label>Legal / Agreement Fee</label>
          <input type="text" class="form-control" data-field="legal" value="${escapeAttr(p.legal)}" />
        </div>
        <div class="form-group">
          <label>Caution Fee</label>
          <input type="text" class="form-control" data-field="caution" value="${escapeAttr(p.caution)}" />
        </div>
        <div class="form-group">
          <label>Service Charge</label>
          <input type="text" class="form-control" data-field="service" value="${escapeAttr(p.service)}" />
        </div>
        <div class="form-group span-full">
          <label>Total Package</label>
          <input type="text" class="form-control" data-field="total" value="${escapeAttr(p.total)}" />
        </div>
      </div>
    </div>
  `).join('');
}

function loginAdmin() {
  const pass = document.getElementById('adminPass').value;
  if (pass === 'DanielsAdmin2026') {
    document.getElementById('adminLogin').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'block';
    document.getElementById('adminErr').style.display = 'none';
    renderAdminEditor();
  } else {
    document.getElementById('adminErr').style.display = 'block';
  }
}

function saveAdminChanges() {
  const cards = document.querySelectorAll('#adminEditorList .admin-unit-card');
  cards.forEach(card => {
    const idx = parseInt(card.getAttribute('data-index'), 10);
    card.querySelectorAll('input[data-field]').forEach(input => {
      const field = input.getAttribute('data-field');
      properties[idx][field] = input.value.trim();
    });
  });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (e) {}
  renderListings(currentFilter);
  renderAdminEditor();
  const msg = document.getElementById('adminSaveMsg');
  msg.textContent = '✓ Changes saved and updated live on the site!';
  msg.style.display = 'block';
}

function resetAdminDefaults() {
  properties = JSON.parse(JSON.stringify(defaultProperties));
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  renderListings(currentFilter);
  renderAdminEditor();
  const msg = document.getElementById('adminSaveMsg');
  msg.textContent = '↺ Restored all listings to default.';
  msg.style.display = 'block';
}

renderListings();
>>>>>>> 910e18f (update Danieel Home Limited website tofinal version)
