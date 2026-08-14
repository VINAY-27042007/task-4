const productsEl = document.getElementById('products');
const categorySel = document.getElementById('category');
const sortSel = document.getElementById('sort');
const searchInput = document.getElementById('search');

const products = [
  {id:1,name:'Desk Lamp',category:'home',price:29.99,rating:4.2},
  {id:2,name:'Wireless Mouse',category:'electronics',price:19.99,rating:4.5},
  {id:3,name:'Coffee Mug',category:'home',price:9.5,rating:4.0},
  {id:4,name:'Noise Cancelling Headphones',category:'electronics',price:99.99,rating:4.8},
  {id:5,name:'Notebook',category:'stationery',price:4.99,rating:3.9}
];

function init(){
  const cats = ['all',...new Set(products.map(p=>p.category))];
  cats.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;categorySel.appendChild(o)});
  render();
  categorySel.addEventListener('change',render);
  sortSel.addEventListener('change',render);
  searchInput.addEventListener('input',render);
}

function render(){
  let out = products.slice();
  const cat = categorySel.value; if(cat && cat!=='all') out = out.filter(p=>p.category===cat);
  const q = searchInput.value.trim().toLowerCase(); if(q) out = out.filter(p=>p.name.toLowerCase().includes(q));
  const sort = sortSel.value;
  if(sort==='price-asc') out.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc') out.sort((a,b)=>b.price-a.price);
  if(sort==='rating-desc') out.sort((a,b)=>b.rating-b.rating?b.rating-a.rating:0);
  productsEl.innerHTML='';
  out.forEach(p=>{
    const card=document.createElement('article'); card.className='project';
    card.innerHTML=`<h4>${p.name}</h4><p>Category: ${p.category}</p><p>Price: $${p.price.toFixed(2)}</p><p>Rating: ${p.rating}</p>`;
    productsEl.appendChild(card);
  });
}

init();
