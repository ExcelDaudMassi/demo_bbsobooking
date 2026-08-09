import { galleryItems } from '../data/galleryData.js';

/**
 * Inisialisasi Galeri Foto
 * Membaca data dari src/data/galleryData.js dan menampilkan foto dari folder /images/gallery/
 */
export function initGallery() {
  const galleryGrid = document.getElementById('gallery-grid');
  if (!galleryGrid) return;

  renderGallery(galleryGrid);
  setupLightbox();
}

function renderGallery(container) {
  container.innerHTML = galleryItems.map(item => {
    const base = import.meta.env.BASE_URL;
    const imagePath = `${base}images/gallery/${item.filename}`;
    
    return `
      <div class="gallery-card-wrapper" data-id="${item.id}">
        <div class="browser-window-header">
          <div class="window-dots">
            <span class="mock-dot red"></span>
            <span class="mock-dot yellow"></span>
            <span class="mock-dot green"></span>
          </div>
          <div class="window-url-bar">
            <span class="lock-icon">🔒</span>
            <span class="mock-url">pama-booking.co.id/gallery/${item.filename}</span>
          </div>
        </div>
        
        <div class="gallery-image-container">
          <img 
            src="${imagePath}" 
            alt="${item.title}" 
            class="gallery-img"
            loading="lazy"
            onerror="this.onerror=null; handleImageError(this, '${item.filename}');"
          />
          <div class="image-overlay-badge">
            <span class="category-pill">${item.category || 'Galeri'}</span>
            <span class="zoom-icon">🔍 Klik untuk perbesar</span>
          </div>
        </div>

        <div class="gallery-caption-box">
          <h4 class="caption-title">${item.title}</h4>
          <p class="caption-desc">${item.description}</p>
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Menangani jika foto belum dimasukkan di folder public/images/gallery/
 */
window.handleImageError = function(imgElement, filename) {
  const container = imgElement.parentElement;
  if (!container) return;

  container.innerHTML = `
    <div class="gallery-placeholder-fallback">
      <div class="placeholder-icon-wrap">🖼️</div>
      <p class="placeholder-text">Foto Belum Tersedia</p>
      <div class="placeholder-instruction">
        Taruh file <code>${filename}</code> di folder:<br>
        <strong>public/images/gallery/</strong>
      </div>
    </div>
  `;
};

/**
 * Setup Lightbox (modal popup saat foto diklik)
 */
function setupLightbox() {
  let lightbox = document.getElementById('gallery-lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'gallery-lightbox';
    lightbox.className = 'lightbox-overlay hidden';
    lightbox.innerHTML = `
      <div class="lightbox-content">
        <button class="lightbox-close-btn" id="lightbox-close" aria-label="Tutup">✕</button>
        <div class="lightbox-body">
          <img src="" alt="" id="lightbox-img" class="lightbox-img" />
          <div class="lightbox-details">
            <h3 id="lightbox-title"></h3>
            <p id="lightbox-desc"></p>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    // Event close lightbox
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.id === 'lightbox-close') {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  // Click handler pada kartu galeri
  document.getElementById('gallery-grid')?.addEventListener('click', (e) => {
    const card = e.target.closest('.gallery-card-wrapper');
    if (!card) return;

    const img = card.querySelector('.gallery-img');
    if (!img) return; // Jika error/placeholder, tidak popup

    const id = card.dataset.id;
    const item = galleryItems.find(g => g.id === id);
    if (!item) return;

    document.getElementById('lightbox-img').src = img.src;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-desc').textContent = item.description;
    
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
}

function closeLightbox() {
  const lightbox = document.getElementById('gallery-lightbox');
  if (lightbox) {
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }
}
