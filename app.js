const media = [
  {file:'79c71c39a9aa3cbceda3b2e941ed003b.jpg',type:'image'},
  {file:'77ad9ba7c9f3afd4c5a02dc2823c8e7e.jpg',type:'image'},
  {file:'522b4c9240f0278030ff84f6d79448af.mp4',type:'video'},
  {file:'19f65a85a2df7f8008172af6bfabf977(1).mp4',type:'video'},
  {file:'8a7185158e470db6b499af3f8ec8672b.jpg',type:'image'},
  {file:'7bd02efd3f07563f561fdb94d4744a75.jpg',type:'image'},
  {file:'bceb2df41cb9d2263c460d88e549c0cf.jpg',type:'image'},
  {file:'fcc5ce7097ee84716887e01bebd93dd6.jpg',type:'image'},
  {file:'19f65a85a2df7f8008172af6bfabf977.mp4',type:'video'},
  {file:'att.PZxdgdS6t93ct5HJoVG6IlZWDsuE5aw9aoVuSjGkrgw.mov',type:'video'}
];
const statusEl=document.querySelector('#status');
const filesEl=document.querySelector('#files');
media.forEach(m=>{const el=document.createElement('span');el.className='file';el.textContent=(m.type==='image'?'IMG · ':'VIDEO · ')+m.file;filesEl.append(el)});
function popupMarkup(item){
  const src='media/'+encodeURIComponent(item.file);
  const title=item.type==='image'?'Zdjęcie':'Nagranie';
  const content=item.type==='image'
    ? `<img class="asset" src="${src}" alt="Zdjęcie">`
    : `<video class="asset" src="${src}" autoplay controls playsinline></video><button class="sound" onclick="const v=document.querySelector('video');v.muted=false;v.play()">Włącz dźwięk / odtwórz</button>`;
  return `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>
    *{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#090d16;color:#fff;font:13px system-ui}.bar{height:30px;background:#182238;display:flex;align-items:center;padding:0 10px;justify-content:space-between;user-select:none}.dot{width:8px;height:8px;border-radius:50%;background:#a5f05b;display:inline-block;margin-right:8px}.stage{height:calc(100% - 30px);display:grid;place-items:center;padding:8px}.asset{display:block;max-width:100%;max-height:100%;object-fit:contain;border-radius:5px}.sound{position:absolute;bottom:8px;left:8px;background:#a5f05b;color:#111;border:0;border-radius:7px;padding:7px 10px;font-weight:700;cursor:pointer}
  </style></head><body><div class="bar"><span><i class="dot"></i>${title}</span><span>×</span></div><div class="stage">${content}</div><script>
  let x=${Math.floor(Math.random()*500)},y=${Math.floor(Math.random()*300)},dx=${(Math.random()*2+1)*(Math.random()<.5?-1:1)},dy=${(Math.random()*2+1)*(Math.random()<.5?-1:1)};
  function bounce(){try{const w=window.outerWidth,h=window.outerHeight,sw=screen.availWidth,sh=screen.availHeight;x+=dx*3;y+=dy*3;if(x<0||x+w>sw)dx*=-1;if(y<0||y+h>sh)dy*=-1;x=Math.max(0,Math.min(sw-w,x));y=Math.max(0,Math.min(sh-h,y));window.moveTo(x,y)}catch(e){}}
  setInterval(bounce,35);
  const v=document.querySelector('video');if(v){v.volume=.8;v.play().catch(()=>{});}
  </scr${'ipt'}></body></html>`;
}
function openItems(items){
  let opened=0,blocked=0;
  // One popup per selected item. The browser may block multiple windows unless pop-ups are allowed.
  for(const item of items){
    const w=window.open('about:blank','_blank','popup=yes,width=480,height=360,resizable=yes');
    if(!w){blocked++;continue;}
    w.document.open();w.document.write(popupMarkup(item));w.document.close();opened++;
  }
  statusEl.textContent=`Otwarto ${opened} z ${items.length} okien.${blocked?` Przeglądarka zablokowała ${blocked}; zezwól na wyskakujące okna i spróbuj ponownie.`:''}`;
}
document.querySelector('#openAll').addEventListener('click',()=>openItems(media));
document.querySelector('#openImages').addEventListener('click',()=>openItems(media.filter(x=>x.type==='image')));
document.querySelector('#openVideos').addEventListener('click',()=>openItems(media.filter(x=>x.type==='video')));
