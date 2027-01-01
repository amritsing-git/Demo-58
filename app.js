// SoftLoop demo store. Replace the WhatsApp number below before publishing.
const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // Example format: 919876543210
const products = [
 {id:1,name:'Rosy Bloom Scrunchie',category:'Scrunchies',price:149,tag:'Bestseller',symbol:'🌸',tone:'#f9e1eb',detail:'A soft, pretty scrunchie for your everyday hairstyles.'},
 {id:2,name:'Satin Bow Scrunchie',category:'Scrunchies',price:179,tag:'Cute pick',symbol:'🎀',tone:'#f5d9e5',detail:'A sweet bow detail with a soft satin-inspired look.'},
 {id:3,name:'Flower Hair Clip',category:'Accessories',price:129,tag:'New',symbol:'🌷',tone:'#f8e8d9',detail:'A tiny floral touch to brighten up your look.'},
 {id:4,name:'Pearl Charm Set',category:'Accessories',price:199,tag:'Lovely set',symbol:'🦪',tone:'#eee5f4',detail:'Delicate little charms for a soft, playful style.'},
 {id:5,name:'Pastel Gift Combo',category:'Gifts',price:349,tag:'Gift favourite',symbol:'🎁',tone:'#f8e6d8',detail:'A cheerful little bundle for someone special.'},
 {id:6,name:'Mini Floral Keychain',category:'Gifts',price:159,tag:'Handpicked',symbol:'🌼',tone:'#e9eee1',detail:'A cute everyday companion for your keys or bag.'},
 {id:7,name:'Butterfly Claw Clip',category:'Accessories',price:189,tag:'Cute pick',symbol:'🦋',tone:'#e5e8f6',detail:'An easy, pretty accessory for quick hairstyles.'},
 {id:8,name:'Blush Scrunchie Duo',category:'Scrunchies',price:249,tag:'Value duo',symbol:'💕',tone:'#f7dce8',detail:'Two lovely scrunchies to mix, match and share.'}
];
let cart = JSON.parse(localStorage.getItem('softloop-cart') || '[]');
let activeCategory = 'All';
const $ = s => document.querySelector(s);
const money = n => '₹' + n.toLocaleString('en-IN');
function renderProducts(){
 const q=$('#searchInput').value.trim().toLowerCase();
 const shown=products.filter(p=>(activeCategory==='All'||p.category===activeCategory)&&(`${p.name} ${p.category} ${p.detail}`).toLowerCase().includes(q));
 $('#productGrid').innerHTML=shown.length?shown.map(p=>`<article class="product-card"><div class="product-visual" style="--tone:${p.tone}"><span class="product-tag">${p.tag}</span><span class="product-symbol">${p.symbol}</span><button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">+</button></div><div class="product-info"><h3>${p.name}</h3><div class="product-meta"><span>${p.category}</span><strong>${money(p.price)}</strong></div></div></article>`).join(''):'<div class="no-results">No little finds here yet. Try another search ♡</div>';
}
function saveCart(){localStorage.setItem('softloop-cart',JSON.stringify(cart));renderCart();}
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart();toast('Added to your bag ♡');}
function changeQty(id,delta){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=delta;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart();}
function renderCart(){const count=cart.reduce((s,x)=>s+x.qty,0);$('#cartCount').textContent=count;$('#drawerCount').textContent=`(${count})`;const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);$('#subtotal').textContent=money(total);$('#cartItems').innerHTML=cart.length?cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-row"><div class="cart-mini" style="--tone:${p.tone}">${p.symbol}</div><div><h4>${p.name}</h4><small>${money(p.price)} each</small><div class="qty-control"><button data-qty="${p.id}" data-delta="-1" aria-label="Decrease quantity">−</button><small>${x.qty}</small><button data-qty="${p.id}" data-delta="1" aria-label="Increase quantity">+</button></div></div><span class="line-price">${money(p.price*x.qty)}</span></div>`}).join(''):'<div class="empty-cart"><span>♡</span><h4>Your bag is waiting</h4><p>Add a little happiness to it.</p></div>';
}
function openCart(){ $('#cartDrawer').classList.add('open');$('#cartOverlay').classList.add('show'); }
function closeCart(){ $('#cartDrawer').classList.remove('open');$('#cartOverlay').classList.remove('show'); }
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),1900);}
function orderOnWhatsApp(){if(!cart.length){toast('Your bag is empty — add something cute first ♡');return;}if(WHATSAPP_NUMBER.includes('X')){toast('Add your WhatsApp number in app.js first');return;}const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `${p.name} x ${x.qty} — ${money(p.price*x.qty)}`});const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);const msg=`Hello SoftLoop! I'd like to place an order:\n\n${lines.join('\n')}\n\nSubtotal: ${money(total)}\n\nPlease share the next steps. ♡`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank','noopener');}
$('#productGrid').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b)addToCart(Number(b.dataset.add));});
$('#cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-qty]');if(b)changeQty(Number(b.dataset.qty),Number(b.dataset.delta));});
$('#categoryTabs').addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll('#categoryTabs button').forEach(x=>x.classList.toggle('active',x===b));renderProducts();});
$('#searchInput').addEventListener('input',renderProducts);$('#openCart').addEventListener('click',openCart);$('#closeCart').addEventListener('click',closeCart);$('#cartOverlay').addEventListener('click',closeCart);$('#checkoutBtn').addEventListener('click',orderOnWhatsApp);
$('#menuToggle').addEventListener('click',()=>$('#mainNav').classList.toggle('show'));document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>$('#mainNav').classList.remove('show')));
const waHref=WHATSAPP_NUMBER.includes('X')?'#contact':`https://wa.me/${WHATSAPP_NUMBER}`;$('#whatsappLink').href=waHref;$('#whatsappLink').target=WHATSAPP_NUMBER.includes('X')?'_self':'_blank';$('#whatsappLink').rel='noopener';
$('#year').textContent=new Date().getFullYear();renderProducts();renderCart();
