const ADMIN_PASSCODE = "DanielsAdmin2026";
const STORAGE_KEY = "danielsHomesPortalV2";
const AUTH_KEY = "danielsHomesAdminSession";

const PAGE_ORDER = ["services", "houses", "about", "testimonials", "contact"];

const DEFAULT_PROPERTIES = [
  {
    id: "oribanwa-1bed",
    pid: "DH-101",
    category: "1bed",
    type: "Rent",
    workflowStatus: "Published",
    badgeText: "Available",
    boosted: true,
    leads: 14,
    views: 320,
    price: 1800000,
    period: "/ year",
    title: "1 Bedroom Flat (Room & Parlor Self-Contained)",
    location: "Oribanwa Phase 2, Awoyaya, Ibeju-Lekki, Lagos",
    agency: 180000,
    agreement: 180000,
    caution: 300000,
    serviceCharge: 500000,
    photos: [
      { src: "assets/inside.jpg", caption: "Interior living & room view" },
      { src: "assets/over.jpg", caption: "Apartment layout overview" },
      { src: "assets/outside.jpg", caption: "Building exterior view" }
    ]
  },
  {
    id: "regent-park-2bed",
    pid: "DH-202",
    category: "2bed",
    type: "Rent",
    workflowStatus: "Published",
    badgeText: "Available",
    boosted: false,
    leads: 19,
    views: 602,
    price: 2500000,
    period: "/ year",
    title: "2 Bedroom Apartment \u2014 Regent Park Estate",
    location: "Oribanwa Phase 2, Ibeju-Lekki, Lagos",
    agency: 250000,
    agreement: 250000,
    caution: 250000,
    serviceCharge: 500000,
    photos: [
      { src: "assets/over.jpg", caption: "Apartment overview" },
      { src: "assets/inside.jpg", caption: "Interior room view" },
      { src: "assets/outside.jpg", caption: "Estate exterior view" }
    ]
  },
  {
    id: "divine-home-3bed",
    pid: "DH-303",
    category: "3bed",
    type: "Rent",
    workflowStatus: "Published",
    badgeText: "Available",
    boosted: true,
    leads: 22,
    views: 745,
    price: 4000000,
    period: "/ year",
    title: "3 Bedroom Flat \u2014 Divine Home Estate",
    location: "No. 3 Osa Paul Street, Divine Home Estate, Off Higher Ground Estate, Sangotedo, Ajah, Lekki, Lagos",
    agency: 400000,
    agreement: 400000,
    caution: 400000,
    serviceCharge: 500000,
    photos: [
      { src: "assets/outside.jpg", caption: "Exterior & compound view" },
      { src: "assets/inside.jpg", caption: "Interior room view" },
      { src: "assets/over.jpg", caption: "Layout overview" }
    ]
  }
];

function loadProperties() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(DEFAULT_PROPERTIES);
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.length ? parsed : structuredClone(DEFAULT_PROPERTIES);
  } catch {
    return structuredClone(DEFAULT_PROPERTIES);
  }
}

function saveProperties() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
  } catch (err) {
    console.warn("Storage warning:", err);
  }
}

let properties = loadProperties();
let isAdmin = sessionStorage.getItem(AUTH_KEY) === "true";
let currentPage = "services";

let bedFilter = "all";
let typeFilter = "all";

let adminStatusFilter = "all";
let adminSearchQuery = "";
let adminTypeFilter = "all";
let adminBedFilter = "all";

let galleryPhotos = [];
let galleryIdx = 0;
let editingPropId = null;
let draftPhotos = [];

function escapeHtml(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatNaira(num) {
  return "\u20A6" + Number(num || 0).toLocaleString("en-NG");
}

function totalPackage(item) {
  return (
    Number(item.price || 0) +
    Number(item.agency || 0) +
    Number(item.agreement || 0) +
    Number(item.caution || 0) +
    Number(item.serviceCharge || 0)
  );
}

const allPages = document.querySelectorAll(".page-view");
const navButtons = document.querySelectorAll(".nav-link-btn[data-go-page]");
const stepPills = document.querySelectorAll(".step-pill[data-go-page]");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const primaryNav = document.getElementById("primaryNav");
const menuToggleBtn = document.getElementById("menuToggleBtn");

function goToPage(pageName) {
  if (pageName === "admin" && !isAdmin) {
    openLoginModal();
    return;
  }

  currentPage = pageName;
  allPages.forEach((sec) => {
    sec.classList.toggle("hidden", sec.id !== `page-${pageName}`);
  });

  navButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.goPage === pageName);
  });

  stepPills.forEach((pill) => {
    pill.classList.toggle("active", pill.dataset.goPage === pageName);
  });

  const pageIndex = PAGE_ORDER.indexOf(pageName);
  if (prevPageBtn && nextPageBtn) {
    if (pageIndex === -1) {
      prevPageBtn.disabled = true;
      nextPageBtn.disabled = true;
    } else {
      prevPageBtn.disabled = pageIndex <= 0;
      nextPageBtn.disabled = pageIndex >= PAGE_ORDER.length - 1;
    }
  }

  primaryNav?.classList.remove("open");
  menuToggleBtn?.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-go-page]").forEach((el) => {
  el.addEventListener("click", () => goToPage(el.dataset.goPage));
});

prevPageBtn?.addEventListener("click", () => {
  const idx = PAGE_ORDER.indexOf(currentPage);
  if (idx > 0) goToPage(PAGE_ORDER[idx - 1]);
});

nextPageBtn?.addEventListener("click", () => {
  const idx = PAGE_ORDER.indexOf(currentPage);
  if (idx >= 0 && idx < PAGE_ORDER.length - 1) goToPage(PAGE_ORDER[idx + 1]);
});

menuToggleBtn?.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("open");
  menuToggleBtn.setAttribute("aria-expanded", String(open));
});

const publicHousesGrid = document.getElementById("publicHousesGrid");
const aboutUnitsStat = document.getElementById("aboutUnitsStat");

function renderPublicHouses() {
  const visibleList = properties.filter((p) => p.workflowStatus === "Published");
  if (aboutUnitsStat) aboutUnitsStat.textContent = String(visibleList.length);

  const filtered = visibleList.filter((item) => {
    const matchBed = bedFilter === "all" || item.category === bedFilter;
    const matchType = typeFilter === "all" || item.type === typeFilter;
    return matchBed && matchType;
  });

  if (!publicHousesGrid) return;
  if (!filtered.length) {
    publicHousesGrid.innerHTML = `<div class="info-card"><p>No listings match that filter right now. Try selecting "All Bedrooms" or "All Types".</p></div>`;
    return;
  }

  publicHousesGrid.innerHTML = filtered
    .map((item) => {
      const cover = item.photos?.[0]?.src || "assets/outside.jpg";
      const count = item.photos?.length || 0;
      const total = totalPackage(item);
      return `
        <article class="house-card">
          <div class="house-thumb">
            <span class="badge-status">${escapeHtml(item.badgeText || "Available")}</span>
            <span class="badge-type">${escapeHtml(item.type || "Rent")}</span>
            <img src="${escapeHtml(cover)}" alt="${escapeHtml(item.title)}" />
            <span class="photo-count-pill">${count} photo${count === 1 ? "" : "s"}</span>
          </div>
          <div class="house-body">
            <div class="house-price">${formatNaira(item.price)} <span>${escapeHtml(item.period || "/ year")}</span></div>
            <h3 class="house-title">${escapeHtml(item.title)}</h3>
            <p class="house-location">${escapeHtml(item.location)}</p>
            <ul class="fee-box">
              <li><span>Rent:</span> <strong>${formatNaira(item.price)}</strong></li>
              <li><span>Agency:</span> <strong>${formatNaira(item.agency)}</strong></li>
              <li><span>Agreement / Legal:</span> <strong>${formatNaira(item.agreement)}</strong></li>
              <li><span>Caution:</span> <strong>${formatNaira(item.caution)}</strong></li>
              <li><span>Service Charge:</span> <strong>${formatNaira(item.serviceCharge)}</strong></li>
              <li class="fee-total"><span>Total:</span> <strong>${formatNaira(total)}</strong></li>
            </ul>
            <div class="house-actions">
              <button type="button" class="btn btn-outline btn-sm open-gallery-btn" data-prop-id="${escapeHtml(item.id)}">
                View inside photos
              </button>
              <button type="button" class="btn btn-ghost btn-sm book-prop-btn" data-unit="${escapeHtml(item.title)}">
                Book a tour &rarr;
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  publicHousesGrid.querySelectorAll(".open-gallery-btn").forEach((btn) => {
    btn.addEventListener("click", () => openGallery(btn.dataset.propId));
  });

  publicHousesGrid.querySelectorAll(".book-prop-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prefInput = document.getElementById("clientProperty");
      if (prefInput) prefInput.value = btn.dataset.unit || "";
      goToPage("contact");
    });
  });
}

document.querySelectorAll("[data-bed]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-bed]").forEach((b) => b.classList.remove("active-bed"));
    btn.classList.add("active-bed");
    bedFilter = btn.dataset.bed;
    renderPublicHouses();
  });
});

document.querySelectorAll("[data-type]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-type]").forEach((b) => b.classList.remove("active-type"));
    btn.classList.add("active-type");
    typeFilter = btn.dataset.type;
    renderPublicHouses();
  });
});

const galleryModal = document.getElementById("galleryModal");
const galleryModalTitle = document.getElementById("galleryModalTitle");
const galleryStageImg = document.getElementById("galleryStageImg");
const galleryStageCaption = document.getElementById("galleryStageCaption");
const galleryThumbsRow = document.getElementById("galleryThumbsRow");

function showGallerySlide(idx) {
  if (!galleryPhotos.length) return;
  galleryIdx = (idx + galleryPhotos.length) % galleryPhotos.length;
  const p = galleryPhotos[galleryIdx];
  galleryStageImg.src = p.src;
  galleryStageImg.alt = p.caption || "Property photo";
  galleryStageCaption.textContent = `${galleryIdx + 1} / ${galleryPhotos.length}${p.caption ? ` \u2014 ${p.caption}` : ""}`;
  galleryThumbsRow.querySelectorAll("img").forEach((img, i) => {
    img.classList.toggle("active", i === galleryIdx);
  });
}

function openGallery(propId) {
  const prop = properties.find((x) => x.id === propId);
  if (!prop) return;
  galleryPhotos = prop.photos?.length ? prop.photos : [{ src: "assets/inside.jpg", caption: prop.title }];
  galleryModalTitle.textContent = `Inside Photos \u2014 ${prop.title}`;
  galleryThumbsRow.innerHTML = galleryPhotos
    .map((p, i) => `<img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption)}" data-idx="${i}" />`)
    .join("");
  galleryThumbsRow.querySelectorAll("img").forEach((img) => {
    img.addEventListener("click", () => showGallerySlide(Number(img.dataset.idx)));
  });
  galleryModal.classList.remove("hidden");
  showGallerySlide(0);
}

document.getElementById("closeGalleryModal")?.addEventListener("click", () => galleryModal.classList.add("hidden"));
document.getElementById("galleryPrevBtn")?.addEventListener("click", () => showGallerySlide(galleryIdx - 1));
document.getElementById("galleryNextBtn")?.addEventListener("click", () => showGallerySlide(galleryIdx + 1));
galleryModal?.addEventListener("click", (e) => {
  if (e.target === galleryModal) galleryModal.classList.add("hidden");
});

document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const pref = document.getElementById("clientProperty").value.trim();
  const text = encodeURIComponent(
    `Hello Daniels Homes Limited, my name is ${name}. I would like to inspect ${pref || "your available properties"}.`
  );
  const waUrl = `https://wa.me/2349062020915?text=${text}`;
  document.getElementById("contactFeedback").innerHTML =
    `Request ready for ${escapeHtml(name)}. <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Continue on WhatsApp &rarr;</a>`;
  e.target.reset();
});

const adminNavBtn = document.getElementById("adminNavBtn");
const footerAdminBtn = document.getElementById("footerAdminBtn");
const adminLoginModal = document.getElementById("adminLoginModal");
const adminPassInput = document.getElementById("adminPassInput");
const adminLoginErr = document.getElementById("adminLoginErr");

function openLoginModal() {
  adminLoginErr.textContent = "";
  adminPassInput.value = "";
  adminLoginModal.classList.remove("hidden");
  adminPassInput.focus();
}

function syncAdminAccessUI() {
  adminNavBtn?.classList.toggle("hidden", !isAdmin);
  if (footerAdminBtn) {
    footerAdminBtn.textContent = isAdmin ? "Admin Portal" : "Admin";
  }
  renderPublicHouses();
  if (isAdmin) renderAdminListings();
}

footerAdminBtn?.addEventListener("click", () => {
  if (isAdmin) {
    goToPage("admin");
  } else {
    openLoginModal();
  }
});

document.getElementById("closeLoginModal")?.addEventListener("click", () => adminLoginModal.classList.add("hidden"));
adminLoginModal?.addEventListener("click", (e) => {
  if (e.target === adminLoginModal) adminLoginModal.classList.add("hidden");
});

document.getElementById("adminLoginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (adminPassInput.value === ADMIN_PASSCODE) {
    isAdmin = true;
    sessionStorage.setItem(AUTH_KEY, "true");
    adminLoginModal.classList.add("hidden");
    syncAdminAccessUI();
    goToPage("admin");
  } else {
    adminLoginErr.textContent = "Incorrect passcode. Try again.";
  }
});

document.getElementById("adminSignOutBtn")?.addEventListener("click", () => {
  isAdmin = false;
  sessionStorage.removeItem(AUTH_KEY);
  syncAdminAccessUI();
  goToPage("services");
});

document.getElementById("resetDefaultsBtn")?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  properties = structuredClone(DEFAULT_PROPERTIES);
  saveProperties();
  renderPublicHouses();
  renderAdminListings();
});

const adminListingsList = document.getElementById("adminListingsList");

function updateStatusCounts() {
  document.getElementById("countAll").textContent = String(properties.length);
  document.getElementById("countPublished").textContent = String(properties.filter((p) => p.workflowStatus === "Published").length);
  document.getElementById("countRented").textContent = String(properties.filter((p) => p.workflowStatus === "Rented").length);
  document.getElementById("countSold").textContent = String(properties.filter((p) => p.workflowStatus === "Sold").length);
  document.getElementById("countUnpublished").textContent = String(properties.filter((p) => p.workflowStatus === "Unpublished").length);
}

function renderAdminListings() {
  if (!isAdmin || !adminListingsList) return;
  updateStatusCounts();

  const q = adminSearchQuery.toLowerCase().trim();
  const list = properties.filter((item) => {
    const stOk = adminStatusFilter === "all" || item.workflowStatus === adminStatusFilter;
    const tyOk = adminTypeFilter === "all" || item.type === adminTypeFilter;
    const bdOk = adminBedFilter === "all" || item.category === adminBedFilter;
    const srOk =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      (item.pid || "").toLowerCase().includes(q);
    return stOk && tyOk && bdOk && srOk;
  });

  if (!list.length) {
    adminListingsList.innerHTML = `<div class="info-card"><p>No properties match your admin filter.</p></div>`;
    return;
  }

  adminListingsList.innerHTML = list
    .map((item) => {
      const cover = item.photos?.[0]?.src || "assets/outside.jpg";
      const photosCount = item.photos?.length || 0;
      return `
        <article class="admin-listing-row">
          <div class="admin-thumb-box">
            <span class="badge-type">${escapeHtml(item.type || "Rent")}</span>
            <img src="${escapeHtml(cover)}" alt="${escapeHtml(item.title)}" />
            <span class="photo-count-pill">${photosCount} photos</span>
          </div>
          <div>
            <div class="admin-row-top">
              <div>
                <span class="mini-tag" style="color:var(--brand-lime); border-color:rgba(102,204,0,0.35);">${escapeHtml(item.type || "Rent").toUpperCase()}</span>
                <h3 style="margin-top:0.35rem;">${escapeHtml(item.title)}</h3>
                <p style="font-size:0.86rem; color:var(--text-muted);">${escapeHtml(item.location)}</p>
              </div>
              <div style="text-align:right;">
                <div class="admin-price">${formatNaira(item.price)}${escapeHtml(item.period || "/ year")}</div>
                <div style="font-size:0.78rem; color:var(--text-muted); margin-top:0.25rem;">
                  PID: <strong>${escapeHtml(item.pid || item.id)}</strong> &bull; Leads: <strong>${item.leads ?? 0}</strong> &bull; Views: <strong>${item.views ?? 0}</strong>
                </div>
              </div>
            </div>

            <div class="admin-meta-pills">
              <span class="mini-tag published">&#10003; ${escapeHtml(item.workflowStatus)}</span>
              ${item.boosted ? `<span class="mini-tag boosted">Featured / Boosted</span>` : ""}
              <span class="mini-tag">Total Package: ${formatNaira(totalPackage(item))}</span>
            </div>

            <div class="admin-action-strip">
              <button type="button" class="btn btn-primary btn-sm edit-prop-btn" data-id="${escapeHtml(item.id)}">Edit Details &amp; Photos</button>
              <button type="button" class="btn btn-outline btn-sm preview-prop-btn" data-id="${escapeHtml(item.id)}">Preview Gallery</button>
              <button type="button" class="btn btn-ghost btn-sm toggle-status-btn" data-id="${escapeHtml(item.id)}">
                ${item.workflowStatus === "Published" ? "Mark Rented" : "Set Published"}
              </button>
              <button type="button" class="btn btn-danger btn-sm delete-prop-btn" data-id="${escapeHtml(item.id)}">Delete</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  adminListingsList.querySelectorAll(".edit-prop-btn").forEach((btn) => {
    btn.addEventListener("click", () => openPropertyEditor(btn.dataset.id));
  });

  adminListingsList.querySelectorAll(".preview-prop-btn").forEach((btn) => {
    btn.addEventListener("click", () => openGallery(btn.dataset.id));
  });

  adminListingsList.querySelectorAll(".toggle-status-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = properties.find((p) => p.id === btn.dataset.id);
      if (!target) return;
      target.workflowStatus = target.workflowStatus === "Published" ? "Rented" : "Published";
      target.badgeText = target.workflowStatus === "Published" ? "Available" : "Rented";
      saveProperties();
      renderPublicHouses();
      renderAdminListings();
    });
  });

  adminListingsList.querySelectorAll(".delete-prop-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      properties = properties.filter((p) => p.id !== btn.dataset.id);
      saveProperties();
      renderPublicHouses();
      renderAdminListings();
    });
  });
}

document.querySelectorAll(".status-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".status-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    adminStatusFilter = tab.dataset.statusFilter;
    renderAdminListings();
  });
});

document.getElementById("adminSearchInput")?.addEventListener("input", (e) => {
  adminSearchQuery = e.target.value;
  renderAdminListings();
});

document.getElementById("adminTypeSelect")?.addEventListener("change", (e) => {
  adminTypeFilter = e.target.value;
  renderAdminListings();
});

document.getElementById("adminBedSelect")?.addEventListener("change", (e) => {
  adminBedFilter = e.target.value;
  renderAdminListings();
});

const propertyEditorModal = document.getElementById("propertyEditorModal");
const editorPhotoGrid = document.getElementById("editorPhotoGrid");

function renderEditorPhotos() {
  if (!editorPhotoGrid) return;
  if (!draftPhotos.length) {
    editorPhotoGrid.innerHTML = `<p style="font-size:0.84rem; color:var(--text-muted);">No photos added yet.</p>`;
    return;
  }

  editorPhotoGrid.innerHTML = draftPhotos
    .map(
      (p, idx) => `
      <div class="photo-tile ${idx === 0 ? "primary-tile" : ""}">
        <img src="${escapeHtml(p.src)}" alt="${escapeHtml(p.caption)}" />
        <input type="text" class="photo-caption-input" data-idx="${idx}" value="${escapeHtml(p.caption || "")}" placeholder="Room label" />
        <div style="display:flex; justify-content:space-between; gap:0.35rem; flex-wrap:wrap;">
          ${
            idx === 0
              ? `<span class="mini-tag boosted">Primary Cover</span>`
              : `<button type="button" class="btn btn-outline btn-sm make-primary-btn" data-idx="${idx}">Make Primary</button>`
          }
          <button type="button" class="btn btn-danger btn-sm remove-photo-btn" data-idx="${idx}">Delete</button>
        </div>
      </div>
    `
    )
    .join("");

  editorPhotoGrid.querySelectorAll(".photo-caption-input").forEach((inp) => {
    inp.addEventListener("input", () => {
      draftPhotos[Number(inp.dataset.idx)].caption = inp.value;
    });
  });

  editorPhotoGrid.querySelectorAll(".make-primary-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      const [picked] = draftPhotos.splice(i, 1);
      draftPhotos.unshift(picked);
      renderEditorPhotos();
    });
  });

  editorPhotoGrid.querySelectorAll(".remove-photo-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      draftPhotos.splice(Number(btn.dataset.idx), 1);
      renderEditorPhotos();
    });
  });
}

function openPropertyEditor(propId) {
  editingPropId = propId;
  const existing = properties.find((p) => p.id === propId);
  const data = existing || {
    id: "prop-" + Date.now(),
    pid: "DH-" + Math.floor(400 + Math.random() * 599),
    category: "1bed",
    type: "Rent",
    workflowStatus: "Published",
    badgeText: "Available",
    boosted: false,
    leads: 0,
    views: 1,
    price: 1800000,
    period: "/ year",
    title: "",
    location: "",
    agency: 180000,
    agreement: 180000,
    caution: 300000,
    serviceCharge: 500000,
    photos: [{ src: "assets/inside.jpg", caption: "Interior view" }]
  };

  document.getElementById("propEditorTitle").textContent = existing ? "Edit Property" : "Post a New Property";
  document.getElementById("propTitleInput").value = data.title;
  document.getElementById("propPidInput").value = data.pid || data.id;
  document.getElementById("propLocationInput").value = data.location;
  document.getElementById("propBedSelect").value = data.category;
  document.getElementById("propTypeSelect").value = data.type;
  document.getElementById("propWorkflowSelect").value = data.workflowStatus;
  document.getElementById("propPriceInput").value = data.price;
  document.getElementById("propPeriodInput").value = data.period || "/ year";
  document.getElementById("propAgencyInput").value = data.agency;
  document.getElementById("propAgreementInput").value = data.agreement;
  document.getElementById("propCautionInput").value = data.caution;
  document.getElementById("propServiceInput").value = data.serviceCharge;

  draftPhotos = Array.isArray(data.photos) ? structuredClone(data.photos) : [];
  renderEditorPhotos();
  propertyEditorModal.classList.remove("hidden");
}

document.getElementById("openNewPropertyBtn")?.addEventListener("click", () => openPropertyEditor(null));
document.getElementById("closePropEditorModal")?.addEventListener("click", () => propertyEditorModal.classList.add("hidden"));
document.getElementById("cancelPropEditorBtn")?.addEventListener("click", () => propertyEditorModal.classList.add("hidden"));
propertyEditorModal?.addEventListener("click", (e) => {
  if (e.target === propertyEditorModal) propertyEditorModal.classList.add("hidden");
});

document.getElementById("propPhotoFilesInput")?.addEventListener("change", (e) => {
  const files = Array.from(e.target.files || []);
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = () => {
      draftPhotos.push({
        src: String(reader.result || ""),
        caption: file.name.replace(/\.[^/.]+$/, "")
      });
      renderEditorPhotos();
    };
    reader.readAsDataURL(file);
  });
  e.target.value = "";
});

document.getElementById("propertyEditorForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isAdmin) return;

  const existing = properties.find((p) => p.id === editingPropId);
  const workflowStatus = document.getElementById("propWorkflowSelect").value;

  const updated = {
    id: existing?.id || "prop-" + Date.now(),
    pid: document.getElementById("propPidInput").value.trim() || "DH-NEW",
    title: document.getElementById("propTitleInput").value.trim(),
    location: document.getElementById("propLocationInput").value.trim(),
    category: document.getElementById("propBedSelect").value,
    type: document.getElementById("propTypeSelect").value,
    workflowStatus,
    badgeText: workflowStatus === "Published" ? "Available" : workflowStatus,
    boosted: existing?.boosted ?? false,
    leads: existing?.leads ?? 0,
    views: existing?.views ?? 1,
    price: Number(document.getElementById("propPriceInput").value || 0),
    period: document.getElementById("propPeriodInput").value.trim() || "/ year",
    agency: Number(document.getElementById("propAgencyInput").value || 0),
    agreement: Number(document.getElementById("propAgreementInput").value || 0),
    caution: Number(document.getElementById("propCautionInput").value || 0),
    serviceCharge: Number(document.getElementById("propServiceInput").value || 0),
    photos: draftPhotos.length ? draftPhotos : [{ src: "assets/inside.jpg", caption: "Interior view" }]
  };

  const idx = properties.findIndex((p) => p.id === updated.id);
  if (idx >= 0) {
    properties[idx] = updated;
  } else {
    properties.unshift(updated);
  }

  saveProperties();
  propertyEditorModal.classList.add("hidden");
  renderPublicHouses();
  renderAdminListings();
});

syncAdminAccessUI();
goToPage("services");
