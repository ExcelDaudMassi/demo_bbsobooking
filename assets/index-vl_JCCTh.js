(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{id:`gallery-1`,filename:`Tahap 1.png`,title:`Tahap 1: Mengisi Peserta & Panitia`,description:`Langkah pertama pemesanan, yaitu menginput data serta jumlah peserta dan panitia pelatihan.`,category:`Tahap 1 Pemesanan`},{id:`gallery-2`,filename:`Tahap 2.png`,title:`Tahap 2: Pilih Rentang Tanggal`,description:`Menentukan jadwal pelaksanaan pelatihan dengan memilih rentang tanggal mulai hingga selesai.`,category:`Tahap 2 Pemesanan`},{id:`gallery-3`,filename:`tahap 3.png`,title:`Tahap 3: Pilih Ruangan Tersedia`,description:`Memilih fasilitas atau ruang pelatihan yang statusnya tersedia pada rentang waktu yang dipilih.`,category:`Tahap 3 Pemesanan`},{id:`gallery-4`,filename:`tahap 4.png`,title:`Tahap 4: Isi Detail Pemesanan`,description:`Mengisi rincian kebutuhan seperti perlengkapan fasilitas, konsumsi, dan catatan khusus acara.`,category:`Tahap 4 Pemesanan`},{id:`gallery-5`,filename:`Tahap 5.png`,title:`Tahap 5: Review & Konfirmasi Pemesanan`,description:`Memeriksa kembali seluruh rangkuman informasi reservasi sebelum diajukan untuk proses approval.`,category:`Tahap 5 Pemesanan`},{id:`gallery-6`,filename:`pesanan masuk ke dashboard admin.png`,title:`Pesanan Masuk ke Dashboard Admin`,description:`Tampilan notifikasi dan daftar pengajuan reservasi baru yang masuk secara langsung ke panel dashboard admin untuk diverifikasi.`,category:`Dashboard Admin`}];function t(){let e=document.getElementById(`gallery-grid`);e&&(n(e),r())}function n(t){t.innerHTML=e.map(e=>{let t=`/demo_bbsobooking/images/gallery/${e.filename}`;return`
      <div class="gallery-card-wrapper" data-id="${e.id}">
        <div class="browser-window-header">
          <div class="window-dots">
            <span class="mock-dot red"></span>
            <span class="mock-dot yellow"></span>
            <span class="mock-dot green"></span>
          </div>
          <div class="window-url-bar">
            <span class="lock-icon">🔒</span>
            <span class="mock-url">pama-booking.co.id/gallery/${e.filename}</span>
          </div>
        </div>
        
        <div class="gallery-image-container">
          <img 
            src="${t}" 
            alt="${e.title}" 
            class="gallery-img"
            loading="lazy"
            onerror="this.onerror=null; handleImageError(this, '${e.filename}');"
          />
          <div class="image-overlay-badge">
            <span class="category-pill">${e.category||`Galeri`}</span>
            <span class="zoom-icon">🔍 Klik untuk perbesar</span>
          </div>
        </div>

        <div class="gallery-caption-box">
          <h4 class="caption-title">${e.title}</h4>
          <p class="caption-desc">${e.description}</p>
        </div>
      </div>
    `}).join(``)}window.handleImageError=function(e,t){let n=e.parentElement;n&&(n.innerHTML=`
    <div class="gallery-placeholder-fallback">
      <div class="placeholder-icon-wrap">🖼️</div>
      <p class="placeholder-text">Foto Belum Tersedia</p>
      <div class="placeholder-instruction">
        Taruh file <code>${t}</code> di folder:<br>
        <strong>public/images/gallery/</strong>
      </div>
    </div>
  `)};function r(){let t=document.getElementById(`gallery-lightbox`);t||(t=document.createElement(`div`),t.id=`gallery-lightbox`,t.className=`lightbox-overlay hidden`,t.innerHTML=`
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
    `,document.body.appendChild(t),t.addEventListener(`click`,e=>{(e.target===t||e.target.id===`lightbox-close`)&&i()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&i()})),document.getElementById(`gallery-grid`)?.addEventListener(`click`,n=>{let r=n.target.closest(`.gallery-card-wrapper`);if(!r)return;let i=r.querySelector(`.gallery-img`);if(!i)return;let a=r.dataset.id,o=e.find(e=>e.id===a);o&&(document.getElementById(`lightbox-img`).src=i.src,document.getElementById(`lightbox-title`).textContent=o.title,document.getElementById(`lightbox-desc`).textContent=o.description,t.classList.remove(`hidden`),document.body.style.overflow=`hidden`)})}function i(){let e=document.getElementById(`gallery-lightbox`);e&&(e.classList.add(`hidden`),document.body.style.overflow=``)}var a=[{selector:`.hero-bg-glow`,speed:-.25,axis:`Y`},{selector:`.laptop-mockup-wrapper`,speed:.12,axis:`Y`},{selector:`.hero-stat-card`,speed:.08,axis:`Y`,stagger:!0},{selector:`.hero-headline`,speed:.06,axis:`Y`},{selector:`.hero-desc`,speed:.05,axis:`Y`},{selector:`.hero-tagline`,speed:.04,axis:`Y`},{selector:`.decorated-graphic-card`,speed:.1,axis:`Y`},{selector:`.company-badge-box`,speed:.1,axis:`Y`},{selector:`.solution-highlight-card`,speed:.1,axis:`Y`},{selector:`.card-feature`,speed:.09,axis:`Y`,stagger:!0},{selector:`.timeline-step`,speed:.07,axis:`Y`,stagger:!0},{selector:`.feature-detail-card`,speed:.08,axis:`Y`,stagger:!0},{selector:`.tech-card`,speed:.09,axis:`Y`,stagger:!0},{selector:`.impact-card`,speed:.1,axis:`Y`,stagger:!0},{selector:`.section-title`,speed:.04,axis:`Y`},{selector:`.section-subtitle`,speed:.03,axis:`Y`},{selector:`.accent-line`,speed:.05,axis:`Y`},{selector:`.cta-inner-content`,speed:.08,axis:`Y`},{selector:`.footer-meta-brand`,speed:.05,axis:`Y`}],o=[],s=!1,c=0,l=window.innerHeight;function u(){o=[],a.forEach(({selector:e,speed:t,stagger:n})=>{document.querySelectorAll(e).forEach((e,r)=>{let i=n?t*(1+r*.15):t;o.push({el:e,speed:i,currentY:0,targetY:0}),e.style.willChange=`transform`})})}function d(){let e=c+l/2;o.forEach(t=>{let n=t.el.getBoundingClientRect(),r=c+n.top+n.height/2;t.targetY=(e-r)*t.speed})}function f(){let e=!1;return o.forEach(t=>{t.currentY+=(t.targetY-t.currentY)*.1,Math.abs(t.targetY-t.currentY)>.05&&(e=!0),t.el.style.transform=`translateY(${t.currentY.toFixed(3)}px)`}),e}function p(){d(),f(),requestAnimationFrame(p)}function m(){c=window.scrollY,s||(s=!0,requestAnimationFrame(()=>{s=!1}))}function h(){l=window.innerHeight,u()}function g(){window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(u(),window.addEventListener(`scroll`,m,{passive:!0}),window.addEventListener(`resize`,h,{passive:!0}),c=window.scrollY,requestAnimationFrame(p))}document.addEventListener(`DOMContentLoaded`,()=>{_(),v(),y(),b(),t(),g()});function _(){let e=document.getElementById(`hamburger-toggle`),t=document.getElementById(`nav-menu`);e&&t&&(e.addEventListener(`click`,n=>{n.stopPropagation(),e.classList.toggle(`active`),t.classList.toggle(`active`)}),t.querySelectorAll(`.nav-link`).forEach(n=>{n.addEventListener(`click`,()=>{e.classList.remove(`active`),t.classList.remove(`active`)})}),document.addEventListener(`click`,n=>{!t.contains(n.target)&&!e.contains(n.target)&&(e.classList.remove(`active`),t.classList.remove(`active`))}))}function v(){document.querySelectorAll(`a[href^="#"]`).forEach(e=>{e.addEventListener(`click`,function(e){let t=this.getAttribute(`href`);if(t===`#`)return;let n=document.querySelector(t);if(n){e.preventDefault();let t=document.body.getBoundingClientRect().top,r=n.getBoundingClientRect().top-t-80;window.scrollTo({top:r,behavior:`smooth`})}})})}function y(){let e=document.querySelectorAll(`section[id], header[id]`),t=document.querySelectorAll(`.nav-link`);e.length===0||t.length===0||window.addEventListener(`scroll`,()=>{let n=window.scrollY,r=``;e.forEach(e=>{let t=e.offsetTop-180,i=e.offsetHeight,a=e.getAttribute(`id`);n>=t&&n<t+i&&(r=a)}),r&&t.forEach(e=>{e.classList.remove(`active`),e.getAttribute(`href`)===`#${r}`&&e.classList.add(`active`)})})}function b(){let e=document.querySelectorAll(`.hero-content, .hero-stats-grid, .laptop-mockup-wrapper, .section-layout, .card-feature, .timeline-step, .feature-detail-card, .gallery-wrapper, .tech-card, .impact-card`);if(`IntersectionObserver`in window&&e.length>0){let t=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`animate-visible`),t.unobserve(e.target))})},{root:null,rootMargin:`0px`,threshold:.1});e.forEach(e=>{e.classList.add(`animate-init`),t.observe(e)})}else e.forEach(e=>e.classList.add(`animate-visible`))}