const cards=[...document.querySelectorAll('.product-card')];
const search=document.getElementById('searchInput');
const chips=[...document.querySelectorAll('.filter-chip')];
const toast=document.getElementById('toast');
let active='All',bag=0,timer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2200)}
function filter(){const query=(search?.value||'').trim().toLowerCase();let shown=0;cards.forEach(card=>{const text=(card.dataset.name+' '+card.dataset.category).toLowerCase();const matches=(active==='All'||text.includes(active.toLowerCase()))&&(!query||text.includes(query));card.hidden=!matches;if(matches)shown++});document.getElementById('emptyState').hidden=shown!==0}
function setFilter(value){active=value;chips.forEach(chip=>chip.classList.toggle('selected',chip.dataset.filter===value));filter();document.getElementById('shop').scrollIntoView({behavior:'smooth'})}
chips.forEach(chip=>chip.addEventListener('click',()=>setFilter(chip.dataset.filter)));
document.querySelectorAll('[data-filter]').forEach(element=>{if(!element.classList.contains('filter-chip'))element.addEventListener('click',()=>setFilter(element.dataset.filter))});
search?.addEventListener('input',filter);
document.querySelectorAll('.add-button').forEach(button=>button.addEventListener('click',()=>{bag++;document.getElementById('bagCount').textContent=bag;notify('Added to your bag. Checkout is not connected yet.')}));
document.querySelectorAll('.heart').forEach(button=>button.addEventListener('click',()=>{button.classList.toggle('liked');button.textContent=button.classList.contains('liked')?'♥':'♡';notify(button.classList.contains('liked')?'Added to your wishlist':'Removed from your wishlist')}));
document.getElementById('bagTop').addEventListener('click',()=>notify(bag?'Your bag has '+bag+' item(s). Checkout is not connected yet.':'Your bag is empty.'));
document.getElementById('wishlistTop').addEventListener('click',()=>notify(document.querySelectorAll('.heart.liked').length+' saved piece(s) in your wishlist.'));
document.getElementById('showAll').addEventListener('click',event=>{event.preventDefault();setFilter('All')});
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
document.getElementById('newsletterForm').addEventListener('submit',event=>{event.preventDefault();document.getElementById('newsletterMessage').textContent='Thank you for joining our society.';event.target.reset()});
window.addEventListener('DOMContentLoaded',()=>{const splash=document.getElementById('splashScreen');if(!splash)return;const hide=()=>{splash.classList.add('is-hidden');window.setTimeout(()=>splash.remove(),1100)};const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;window.setTimeout(hide,reduceMotion?900:3600);splash.addEventListener('click',hide,{once:true});});
