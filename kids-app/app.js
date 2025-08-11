const items = [
  {label: 'Red', color:'#ff4d4f', sound: ''},
  {label: 'Blue', color:'#4da6ff', sound: ''},
  {label: 'Green', color:'#32d296', sound: ''},
  {label: 'Yellow', color:'#ffd43b', sound: ''},
  {label: 'Cat', color:'#f3a683', sound: 'meow'},
  {label: 'Dog', color:'#f7d794', sound: 'woof'},
  {label: 'Cow', color:'#b8e994', sound: 'moo'},
  {label: 'Duck', color:'#f6e58d', sound: 'quack'}
];

function createTile(item){
  const el = document.createElement('div');
  el.className = 'tile';
  el.style.background = item.color + '22';
  el.innerHTML = `<div class="emoji">🎨</div><div class="label">${item.label}</div>`;
  el.addEventListener('click', () => playItem(item, el));
  return el;
}

function playItem(item, el){
  el.animate([{transform:'scale(1)'},{transform:'scale(1.05)'},{transform:'scale(1)'}], {duration:240});
  if('speechSynthesis' in window){
    const u = new SpeechSynthesisUtterance(item.label);
    u.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  }
}

function render(list){
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  list.forEach(i => grid.appendChild(createTile(i)));
}

function shuffle(a){
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
}

render(items);
document.getElementById('shuffle').addEventListener('click', ()=>{shuffle(items);render(items)});
