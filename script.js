const wallpapers = [
  { title: 'Quiet valley', category: 'nature', size: '3840 × 2160 px', description: 'A green pause between one task and the next.', image: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Clay forms', category: 'abstract', size: '3000 × 2000 px', description: 'Soft shapes and warm color for a clear head.', image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Morning light', category: 'minimal', size: '3840 × 2160 px', description: 'A little sunlight, exactly where you need it.', image: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=85' },
  { title: 'After rain', category: 'nature', size: '3200 × 2133 px', description: 'The kind of blue that makes space to breathe.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Night drive', category: 'night', size: '3840 × 2160 px', description: 'For late ideas and the last open tab.', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Blue hour', category: 'minimal', size: '3000 × 2000 px', description: 'A quiet horizon for a quieter desktop.', image: 'https://images.unsplash.com/photo-1510784722466-f2aa9c52fff6?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Open sky', category: 'nature', size: '3840 × 2160 px', description: 'A horizon line with nowhere to rush to.', image: 'https://images.unsplash.com/photo-1473445361085-b9a07f55608b?auto=format&fit=crop&w=1200&q=85' },
  { title: 'Rose geometry', category: 'abstract', size: '3000 × 2000 px', description: 'Unexpected color, neatly composed.', image: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=1200&q=85' },
  { title: 'City stillness', category: 'night', size: '3840 × 2160 px', description: 'A small window into the electric dark.', image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85' }
];
const grid = document.querySelector('#wallpaper-grid');
const emptyState = document.querySelector('#empty-state');
const searchInput = document.querySelector('#search-input');
const dialog = document.querySelector('#preview-dialog');
let activeFilter = 'all';
function cardTemplate(wallpaper, index) { return `<article class="wallpaper-card" data-category="${wallpaper.category}" data-search="${wallpaper.title.toLowerCase()} ${wallpaper.category}" data-index="${index}" tabindex="0" role="button" aria-label="Preview ${wallpaper.title}"><div class="card-image"><img src="${wallpaper.image}" alt="${wallpaper.title} wallpaper" loading="lazy"><div class="card-overlay"><span>View wallpaper</span><b aria-hidden="true">↗</b></div></div><div class="card-info"><div><h3>${wallpaper.title}</h3><p>${wallpaper.category}</p></div><span class="card-number">0${index + 1}</span></div></article>`; }
function renderWallpapers() { const query = searchInput.value.trim().toLowerCase(); const visible = wallpapers.filter((wallpaper) => (activeFilter === 'all' || wallpaper.category === activeFilter) && `${wallpaper.title} ${wallpaper.category}`.toLowerCase().includes(query)); grid.innerHTML = visible.map((wallpaper) => cardTemplate(wallpaper, wallpapers.indexOf(wallpaper))).join(''); emptyState.hidden = visible.length > 0; }
function openPreview(index) { const wallpaper = wallpapers[index]; document.querySelector('#preview-image').src = wallpaper.image; document.querySelector('#preview-image').alt = `${wallpaper.title} wallpaper preview`; document.querySelector('#preview-title').textContent = wallpaper.title; document.querySelector('#preview-category').textContent = wallpaper.category; document.querySelector('#preview-description').textContent = wallpaper.description; document.querySelector('#preview-size').textContent = wallpaper.size; const download = document.querySelector('#download-button'); download.href = wallpaper.image.replace('w=1200', 'w=2400'); download.download = `${wallpaper.title.toLowerCase().replaceAll(' ', '-')}-wallpaper.jpg`; dialog.showModal(); }
document.querySelectorAll('.filter-button').forEach((button) => button.addEventListener('click', () => { document.querySelector('.filter-button.is-active').classList.remove('is-active'); button.classList.add('is-active'); activeFilter = button.dataset.filter; renderWallpapers(); }));
searchInput.addEventListener('input', renderWallpapers);
grid.addEventListener('click', (event) => { const card = event.target.closest('.wallpaper-card'); if (card) openPreview(Number(card.dataset.index)); });
grid.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openPreview(Number(event.target.dataset.index)); } });
document.querySelector('#close-preview').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
renderWallpapers();
