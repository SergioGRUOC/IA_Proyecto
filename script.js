// Horóscopo generativo – R4 refinado
const grid = document.getElementById('grid');
const detail = document.getElementById('detail');
const back = document.getElementById('back');
const crumbSign = document.getElementById('crumb-sign');
const homeBtn = document.getElementById('home');
const switchBtn = document.getElementById('switch');
const detailImg = document.getElementById('detail-img');
const detailTitle = document.getElementById('detail-title');
const detailText = document.getElementById('detail-text');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const SIGNS = Object.keys(NAMES);
let currentIndex = 0;

// Mostrar portada
function showGrid(){
  detail.classList.add('hidden');
  grid.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
  history.replaceState(null, '', ' ');
  // guarda estado
  localStorage.setItem('lastView', 'grid');
}

// Mostrar detalle
function showDetail(signKey){
  currentIndex = SIGNS.indexOf(signKey);
  const pretty = NAMES[signKey];
  crumbSign.textContent = pretty;
  detailTitle.textContent = pretty;
  detailText.textContent = DATA[signKey] || '';

  const imgPath = `assets/images/${signKey}.png`;
  detailImg.src = imgPath;
  detailImg.alt = `Ilustración de ${pretty}`;

  grid.classList.add('hidden');
  detail.classList.remove('hidden');
  window.scrollTo({top:0, behavior:'smooth'});
  location.hash = signKey; // deep link
  localStorage.setItem('lastSign', signKey);

  // Preload próxima imagen para navegación más fluida
  const nextIdx = (currentIndex + 1) % SIGNS.length;
  const preload = new Image();
  preload.src = `assets/images/${SIGNS[nextIdx]}.png`;
}

// Delegación: click en tarjeta
grid.addEventListener('click', (e)=>{
  const card = e.target.closest('.card');
  if(!card) return;
  showDetail(card.dataset.sign);
});

// Botones básicos
back.addEventListener('click', (e)=>{ e.preventDefault(); showGrid(); });
homeBtn.addEventListener('click', showGrid);
switchBtn.addEventListener('click', showGrid);

// Navegación anterior/siguiente
prevBtn.addEventListener('click', ()=>{
  currentIndex = (currentIndex - 1 + SIGNS.length) % SIGNS.length;
  showDetail(SIGNS[currentIndex]);
});
nextBtn.addEventListener('click', ()=>{
  currentIndex = (currentIndex + 1) % SIGNS.length;
  showDetail(SIGNS[currentIndex]);
});

// Teclado: flechas y escape
document.addEventListener('keydown', (e)=>{
  if(detail.classList.contains('hidden')) return;
  if(e.key === 'ArrowLeft'){ prevBtn.click(); }
  if(e.key === 'ArrowRight'){ nextBtn.click(); }
  if(e.key === 'Escape'){ showGrid(); }
});

// Deep linking via hash (#aries, etc.) y persistencia simple
window.addEventListener('load', ()=>{
  const key = location.hash.replace('#','').toLowerCase();
  if(SIGNS.includes(key)) {
    showDetail(key);
    return;
  }
  const lastSign = localStorage.getItem('lastSign');
  const lastView = localStorage.getItem('lastView');
  if(lastView === 'grid' || !lastSign) return; // portada por defecto
  if(SIGNS.includes(lastSign)) showDetail(lastSign);
});