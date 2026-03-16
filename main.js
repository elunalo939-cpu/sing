/* ===== EMMANUELS COMPANY LIMITED — main.js ===== */

// ── PRODUCTS DATA ──
const PRODUCTS = [
  {name:'Box Profile Sheet – Gauge 30 (3m)',price:850,emoji:'🏗️',cat:'iron',desc:'Popular box profile mabati. Galvanized for rust resistance. Ideal for homes and commercial buildings.',badge:'b-hot',badgeTxt:'Best Seller'},
  {name:'Box Profile Sheet – Gauge 28 (3m)',price:1100,emoji:'🏗️',cat:'iron',desc:'Heavy-duty gauge 28 for factories, warehouses and premium homes. Thicker steel, longer life.',badge:'b-top',badgeTxt:'Premium'},
  {name:'Box Profile Sheet – Gauge 26 (3m)',price:1450,emoji:'🏗️',cat:'iron',desc:'Extra-heavy gauge 26 for industrial buildings. Maximum durability, minimal maintenance.',badge:'',badgeTxt:''},
  {name:'Corrugated Sheet – Gauge 30 (3m)',price:720,emoji:'🌊',cat:'iron',desc:'Classic corrugated design. Lightweight and easy to install. Perfect for residential roofing.',badge:'',badgeTxt:''},
  {name:'Corrugated Sheet – Gauge 28 (3m)',price:950,emoji:'🌊',cat:'iron',desc:'Heavy corrugated with superior storm resistance. Great for upcountry and coastal regions.',badge:'',badgeTxt:''},
  {name:'Coloured Iron Sheet – Gauge 30',price:980,emoji:'🎨',cat:'iron',desc:'Prepainted mabati: Red, Green, Blue, Charcoal, Maroon. Aesthetic and weather-resistant.',badge:'b-new',badgeTxt:'New Colours'},
  {name:'Coloured Iron Sheet – Gauge 28',price:1280,emoji:'🎨',cat:'iron',desc:'Premium gauge 28 coloured sheets. Factory-applied paint with superior strength.',badge:'b-top',badgeTxt:'Premium'},
  {name:'Roman Tile Steel Sheet (3m)',price:1650,emoji:'🏛️',cat:'iron',desc:'Tile-effect steel sheet. Premium tiled look at a fraction of the cost.',badge:'b-new',badgeTxt:'Trending'},
  {name:'Roofing Nails 3" – Umbrella Head (2kg)',price:180,emoji:'🔨',cat:'nails',desc:'Galvanized umbrella-head nails for iron sheet fixing. Rust-proof. 2kg covers ~3 sheets.',badge:'b-hot',badgeTxt:'Top Pick'},
  {name:'Roofing Nails 4" – Bulk Pack (5kg)',price:420,emoji:'🔨',cat:'nails',desc:'Longer 4-inch umbrella nails for thick timber rafters. 5kg value pack.',badge:'',badgeTxt:''},
  {name:'Round Wire Nails – 2" (5kg)',price:350,emoji:'🪛',cat:'nails',desc:'Bright wire nails for timber framing and joinery. Smooth shank for easy driving.',badge:'',badgeTxt:''},
  {name:'Round Wire Nails – 3" (5kg)',price:400,emoji:'🪛',cat:'nails',desc:'Medium wire nails for roof timber and wall framing. Bulk savings available.',badge:'',badgeTxt:''},
  {name:'Round Wire Nails – 4" (10kg)',price:750,emoji:'🪛',cat:'nails',desc:'10kg bulk pack. Best value per kg for contractors.',badge:'b-sale',badgeTxt:'Bulk Deal'},
  {name:'Masonry / Cut Nails (2kg)',price:280,emoji:'⚡',cat:'nails',desc:'Hardened steel nails for concrete, brick and masonry. 2kg pack.',badge:'',badgeTxt:''},
  {name:'Self-Drilling Roofing Screws (100pcs)',price:350,emoji:'🔩',cat:'screws',desc:'Hex-head with neoprene washer. Self-tapping into steel purlin. Weatherproof.',badge:'b-hot',badgeTxt:'Popular'},
  {name:'Self-Drilling Screws – Box 500pcs',price:1500,emoji:'🔩',cat:'screws',desc:'Value box of 500 roofing screws. Ideal for large projects and contractors.',badge:'b-sale',badgeTxt:'Save 15%'},
  {name:'Chipboard / Wood Screws (200pcs)',price:290,emoji:'🔩',cat:'screws',desc:'Countersunk head screws for timber joinery, doors and windows.',badge:'',badgeTxt:''},
  {name:'Rawl Bolts / Wall Anchors (20pcs)',price:220,emoji:'⚓',cat:'screws',desc:'Heavy-duty expanding anchors for concrete and masonry. M8 and M10.',badge:'',badgeTxt:''},
  {name:'Ridge Cap – Standard (3m)',price:320,emoji:'🏠',cat:'access',desc:'Galvanized steel ridge cap to seal roof apex. Fits all sheet types.',badge:'',badgeTxt:''},
  {name:'Coloured Ridge Cap (3m)',price:450,emoji:'🏠',cat:'access',desc:'Matching coloured ridge cap for prepainted mabati. Professional finish.',badge:'',badgeTxt:''},
  {name:'Valley Gutter – Galvanized (3m)',price:550,emoji:'🌧️',cat:'access',desc:'Channels rainwater away from roof valleys. Prevents leakage.',badge:'',badgeTxt:''},
  {name:'Eaves Half-Round Gutter (3m)',price:620,emoji:'🌧️',cat:'access',desc:'Half-round eaves gutter for collecting roof runoff. With brackets.',badge:'b-new',badgeTxt:'New'},
  {name:'Polycarbonate Clear Sheet (3m)',price:1200,emoji:'☀️',cat:'access',desc:'Transparent roof light sheet for natural daylight. UV-treated.',badge:'b-hot',badgeTxt:'Popular'},
  {name:'Bitumen Flashing Tape (10m Roll)',price:680,emoji:'🩹',cat:'access',desc:'Self-adhesive tape for sealing roof penetrations and cracks.',badge:'',badgeTxt:''},
  {name:'PVC Downpipe – 3m Section',price:390,emoji:'🚿',cat:'access',desc:'Round or square PVC downpipe for channelling rainwater from gutters.',badge:'',badgeTxt:''},
  {name:'C-Purlin – Galvanized 2.5m',price:650,emoji:'⚙️',cat:'steel',desc:'C-section steel purlin for roof framing. Lightweight and strong.',badge:'',badgeTxt:''},
  {name:'Z-Purlin – Galvanized 3m',price:920,emoji:'⚙️',cat:'steel',desc:'Heavy-duty Z-purlin for commercial buildings. Pre-punched holes.',badge:'',badgeTxt:''},
  {name:'Angle Iron / Angle Bar (3m)',price:780,emoji:'📐',cat:'steel',desc:'Hot-rolled mild steel angle iron. Sizes: 25x25, 40x40, 50x50mm.',badge:'',badgeTxt:''},
  {name:'Galvanized Binding Wire (2kg Roll)',price:240,emoji:'🔗',cat:'steel',desc:'Black annealed binding wire for tying rebar and mesh.',badge:'',badgeTxt:''},
  {name:'Deformed Rebar – Y12 (12m Bar)',price:1350,emoji:'🏗️',cat:'steel',desc:'Grade 500 deformed rebar. 12mm diameter. Y8, Y10, Y12, Y16 available.',badge:'b-sale',badgeTxt:'Low Price'},
  {name:'Square Hollow Section SHS 40x40 (6m)',price:2100,emoji:'⬛',cat:'steel',desc:'Mild steel SHS tubing for gates, fencing and frames. Weldable.',badge:'',badgeTxt:''},
  {name:'Roof Paint – Anti-Rust (5L)',price:1800,emoji:'🎨',cat:'paint',desc:'Anti-rust UV-stable waterproof roof paint. 5L covers ~25m². Red, Green, Grey.',badge:'b-new',badgeTxt:'New In'},
  {name:'Silicone Roof Sealant (280ml)',price:320,emoji:'💊',cat:'paint',desc:'Flexible silicone for sealing gaps around screws and penetrations.',badge:'',badgeTxt:''},
  {name:'Bitumen Paint – Black (5L)',price:950,emoji:'🪣',cat:'paint',desc:'Thick bituminous black paint for waterproofing foundations and steel.',badge:'',badgeTxt:''},
  {name:'Red Oxide Metal Primer (4L)',price:1100,emoji:'🟠',cat:'paint',desc:'Red oxide primer for steel surfaces. Excellent rust inhibitor.',badge:'',badgeTxt:''},
  {name:'Claw Hammer – 500g',price:480,emoji:'🔧',cat:'tools',desc:'Heavy-duty 500g claw hammer with fibreglass anti-vibration handle.',badge:'',badgeTxt:''},
  {name:'Cordless Drill/Driver – 12V',price:3200,emoji:'🔋',cat:'tools',desc:'12V rechargeable drill. Ideal for roofing screws. 2 batteries and charger included.',badge:'b-top',badgeTxt:'Best Value'},
  {name:'Angle Grinder – 4.5" 850W',price:2800,emoji:'⚡',cat:'tools',desc:'850W angle grinder for cutting and grinding steel. 3 discs included.',badge:'',badgeTxt:''},
  {name:'Steel Measuring Tape – 10m',price:380,emoji:'📏',cat:'tools',desc:'10m auto-lock tape with magnetic hook. Essential for roofing work.',badge:'',badgeTxt:''},
  {name:'Heavy-Duty Work Gloves (Pair)',price:220,emoji:'🧤',cat:'tools',desc:'Cut-resistant leather palm gloves for handling iron sheets and steel.',badge:'',badgeTxt:''},
];

// CARD BG COLOURS
const CARD_COLORS = {
  iron:  ['linear-gradient(135deg,#0f2044,#1a3560)','linear-gradient(135deg,#134e4a,#0d9488)','linear-gradient(135deg,#1e3a5f,#2563eb)','linear-gradient(135deg,#4c1d95,#7c3aed)'],
  nails: ['linear-gradient(135deg,#1e2a3a,#334155)','linear-gradient(135deg,#1a3a4a,#0e7490)','linear-gradient(135deg,#1a2a1a,#166534)'],
  screws:['linear-gradient(135deg,#0a2a4a,#0369a1)','linear-gradient(135deg,#2a1a3a,#5b21b6)'],
  access:['linear-gradient(135deg,#1a2a1a,#14532d)','linear-gradient(135deg,#0a2a3a,#0369a1)','linear-gradient(135deg,#0a3a4a,#0e9ab0)'],
  steel: ['linear-gradient(135deg,#1a2a3a,#1e40af)','linear-gradient(135deg,#3a2a4a,#5a3a6a)'],
  paint: ['linear-gradient(135deg,#7c2d12,#dc2626)','linear-gradient(135deg,#374151,#6b7280)'],
  tools: ['linear-gradient(135deg,#451a03,#92400e)','linear-gradient(135deg,#1e3a5f,#1d4ed8)'],
};
function cardColor(cat, i){
  const arr = CARD_COLORS[cat] || CARD_COLORS.iron;
  return arr[i % arr.length];
}

// ── RENDER PRODUCTS ──
function renderProducts(){
  const grid = document.getElementById('products-grid');
  grid.innerHTML = PRODUCTS.map((p, i) => `
    <div class="pcard reveal" data-cat="${p.cat}" data-name="${p.name.toLowerCase()}">
      <div class="pcard-img" style="background:${cardColor(p.cat,i)}">${p.emoji}</div>
      ${p.badge ? `<span class="pbadge ${p.badge}">${p.badgeTxt}</span>` : ''}
      <div class="pcard-body">
        <div class="pcard-cat">${catLabel(p.cat)}</div>
        <div class="pcard-name">${p.name}</div>
        <div class="pcard-desc">${p.desc}</div>
        <div class="pcard-footer">
          <div class="pcard-price">KSh ${p.price.toLocaleString()} <small>/ unit</small></div>
          <button class="btn-add" onclick="addToCart(this,'${p.name.replace(/'/g,"\\'")}',${p.price},'${p.emoji}')">+ Add</button>
        </div>
      </div>
    </div>
  `).join('');
  observeReveal();
  filterProducts();
}

function catLabel(c){
  return {iron:'Iron Sheets',nails:'Nails',screws:'Screws & Fasteners',access:'Roofing Accessories',steel:'Steel & Frame',paint:'Paint & Sealants',tools:'Tools'}[c]||c;
}

// ── FILTER & SEARCH ──
let activeCat = 'all';
function filterProducts(){
  const q = (document.getElementById('search-input').value||'').toLowerCase();
  const cards = document.querySelectorAll('.pcard');
  let visible = 0;
  cards.forEach(c => {
    const catOk = activeCat === 'all' || c.dataset.cat === activeCat;
    const srchOk = !q || c.dataset.name.includes(q) || c.querySelector('.pcard-name').textContent.toLowerCase().includes(q);
    if(catOk && srchOk){ c.classList.remove('hidden'); visible++; }
    else { c.classList.add('hidden'); }
  });
  document.getElementById('results-info').textContent = `Showing ${visible} product${visible!==1?'s':''}`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('search-input').addEventListener('input', filterProducts);
  document.getElementById('filter-row').addEventListener('click', e => {
    const btn = e.target.closest('.f-btn');
    if(!btn) return;
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    filterProducts();
  });
});

// ── CART ──
let cart = [];

function addToCart(btn, name, price, emoji){
  const ex = cart.find(i => i.name === name);
  if(ex){ ex.qty++; } else { cart.push({name, price, emoji, qty:1}); }
  updateCartUI();
  showToast(emoji + ' <strong>' + name + '</strong> added!');
  const orig = btn.textContent;
  btn.textContent = '✔ Added!';
  btn.style.background = '#10b981';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 1400);
}

function removeFromCart(name){
  cart = cart.filter(i => i.name !== name);
  updateCartUI();
}

function updateCartUI(){
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s,i) => s + i.qty, 0);
  document.getElementById('nav-badge').textContent = count;
  document.getElementById('cart-total').textContent = total.toLocaleString();
  const body = document.getElementById('cart-body');
  if(cart.length === 0){
    body.innerHTML = '<div class="cart-empty"><div class="cart-empty-ico">🛒</div><p>Your cart is empty.<br>Browse and add products!</p></div>';
    return;
  }
  body.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="ci-emo">${i.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${i.name}</div>
        <div class="ci-price">KSh ${(i.price*i.qty).toLocaleString()}</div>
        <div class="ci-qty">Qty: ${i.qty} × KSh ${i.price.toLocaleString()}</div>
      </div>
      <button class="ci-rm" onclick="removeFromCart('${i.name.replace(/'/g,"\\'")}')">✕</button>
    </div>
  `).join('');
}

function toggleCart(){
  document.getElementById('cart-sidebar').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
}

function checkout(){
  if(cart.length === 0){ showToast('🛒 Your cart is empty!'); return; }
  const lines = cart.map(i => `• ${i.qty}x ${i.name} @ KSh ${i.price.toLocaleString()}`).join('%0A');
  const total = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const msg = `Hello EMMANUELS COMPANY LIMITED,%0A%0AI would like to order:%0A%0A${lines}%0A%0ATotal: KSh ${total.toLocaleString()}%0A%0APlease confirm availability and delivery. Thank you!`;
  window.open('https://wa.me/254710545977?text=' + msg, '_blank');
}

// ── TOAST ──
function showToast(html){
  const wrap = document.getElementById('toast-wrap');
  const t = document.createElement('div');
  t.className = 'toast'; t.innerHTML = html;
  wrap.appendChild(t);
  setTimeout(() => t.classList.add('show'), 30);
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 2800);
}

function submitForm(){
  showToast('📨 <strong>Enquiry sent!</strong> We will contact you shortly.');
}

// ── SCROLL REVEAL ──
function observeReveal(){
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.07 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  observeReveal();
});
