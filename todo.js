const listEl = document.getElementById('list');
const newTask = document.getElementById('newTask');
const addBtn = document.getElementById('addBtn');
const clearBtn = document.getElementById('clearBtn');

function load(){
  const items = JSON.parse(localStorage.getItem('todo-items')||'[]');
  render(items);
}
function save(items){ localStorage.setItem('todo-items', JSON.stringify(items)); }
function render(items){ listEl.innerHTML=''; items.forEach((it,idx)=>{
  const li=document.createElement('li'); li.style.display='flex'; li.style.justifyContent='space-between'; li.style.alignItems='center';
  const left=document.createElement('div'); left.style.display='flex'; left.style.alignItems='center';
  const chk=document.createElement('input'); chk.type='checkbox'; chk.checked=it.done; chk.addEventListener('change',()=>{items[idx].done=chk.checked; save(items); render(items)});
  const span=document.createElement('span'); span.textContent=it.text; span.style.marginLeft='8px'; if(it.done) span.style.textDecoration='line-through';
  left.appendChild(chk); left.appendChild(span);
  const del=document.createElement('button'); del.textContent='Delete'; del.addEventListener('click',()=>{items.splice(idx,1); save(items); render(items)});
  li.appendChild(left); li.appendChild(del); listEl.appendChild(li);
}); }

addBtn.addEventListener('click', ()=>{
  const v=newTask.value.trim(); if(!v) return; const items=JSON.parse(localStorage.getItem('todo-items')||'[]'); items.push({text:v,done:false}); save(items); newTask.value=''; render(items);
});
clearBtn.addEventListener('click', ()=>{
  let items=JSON.parse(localStorage.getItem('todo-items')||'[]'); items = items.filter(i=>!i.done); save(items); render(items);
});

load();
