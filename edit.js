// 編集モード（URLの最後に ?edit を付けた時だけ動く）。書いた内容はこの端末に残り、「まとめてコピー」で取り出す
(()=>{const KEY='edit:'+location.pathname.replace(/index\.html$/,''),main=document.querySelector('main');
let D={t:{},m:[]};try{D=Object.assign(D,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D))}catch(_){alert('この端末に保存できませんでした。先に「まとめてコピー」を押してください')}draw()};
const txt=e=>{const c=e.cloneNode(true);c.querySelectorAll('u').forEach(u=>u.textContent='＿＿');c.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));c.querySelectorAll('div,p').forEach(b=>b.prepend('\n'));c.querySelectorAll('b').forEach(b=>{if(b.nextSibling)b.append('\n')});return c.textContent.replace(/\u00a0/g,' ').replace(/\n{3,}/g,'\n\n').trim()};
const where=e=>{const s=e.closest('section'),d=e.closest('.D');return (s?s.querySelector('h2').dataset.o0||s.querySelector('h2').textContent:'はじめ')+(d?' ／ '+[...d.querySelectorAll('small,h4')].map(x=>x.dataset.o0||x.textContent).join(' '):'')};
const els=[];(function walk(n){for(const e of n.children){if(/^(NAV|BUTTON|SCRIPT|TEXTAREA|INPUT|IFRAME|SUMMARY|A|IMG|SELECT|EM)$/.test(e.tagName)||e.classList.contains('lkb'))continue;if([...e.childNodes].some(c=>c.nodeType===3&&c.data.trim())&&!e.querySelector('button,textarea'))els.push(e);else walk(e)}})(main);
els.forEach(e=>{e.dataset.o0=txt(e);e._h=e.innerHTML});
els.forEach((e,i)=>{const s=D.t[i];if(s&&s.a===e.dataset.o0)e.innerHTML=s.h;
 try{e.contentEditable='plaintext-only'}catch(_){e.contentEditable='true'}e.classList.add('ed');mark(e,i);
 e.addEventListener('input',()=>{const b=txt(e);if(b===e.dataset.o0)delete D.t[i];else D.t[i]={a:e.dataset.o0,b,h:e.innerHTML,w:where(e)};mark(e,i);save()})});
function mark(e,i){e.classList.toggle('ch',!!(D.t[i]&&D.t[i].a===e.dataset.o0))}
document.addEventListener('click',e=>{if(e.target.closest('.ed')&&e.target.closest('label'))e.preventDefault();const g=e.target.closest('img');if(g&&!g.closest('#eb')){e.preventDefault();const s=g.closest('figure'),n=(s&&s.textContent.trim().slice(0,30))||g.alt||'';memo('画像「'+(n||g.getAttribute('src'))+'」（'+(main.contains(g)?where(g):'表紙')+'）')}},true);
function memo(w){const v=prompt(w+'\nどう直すか書いてください');if(v&&v.trim()){D.m.push({w,v:v.trim()});save()}}
const st=document.createElement('style');st.textContent='.lkb{display:none}.ed{outline:1px dashed #c9b48a;outline-offset:3px;border-radius:3px;cursor:text}.ed:focus{outline:2px solid #1d6fd1}.ed.ch{background:#fff3b0!important;color:#2a2320!important}img{cursor:pointer}body{padding-bottom:130px}#eb{position:fixed;left:0;right:0;bottom:0;z-index:99;background:#1f2430;color:#fff;padding:10px 12px calc(10px + env(safe-area-inset-bottom));font-size:14px;line-height:1.5}#eb p{text-align:center;margin-bottom:7px}#eb div{display:flex;gap:8px;max-width:640px;margin:0 auto}#eb button{flex:1;border:0;border-radius:10px;min-height:44px;font-weight:700;font-size:14px;background:#454c5e;color:#fff}#eb #ec{flex:1.6;background:#ffd34d;color:#222}';document.head.append(st);
const bar=document.createElement('div');bar.id='eb';bar.innerHTML='<p></p><div><button id="em">メモを書く</button><button id="er">全部戻す</button><button id="ec">まとめてコピー</button></div>';document.body.append(bar);
const n=()=>Object.keys(D.t).length+D.m.length;
function draw(){bar.querySelector('p').textContent=n()?'直した所 '+n()+'か所':'文字をタップすると直せます。画像はタップでメモ'}
const out=()=>'【特典の修正】'+document.title+'\n'+location.origin+location.pathname+'\n\n'+[...Object.entries(D.t).sort((a,b)=>a[0]-b[0]).map(([,x])=>'■ '+x.w+'\n前：'+x.a+'\n後：'+(x.b||'（消す）')),...D.m.map(x=>'■ '+x.w+'\nメモ：'+x.v)].join('\n\n');
bar.querySelector('#em').onclick=()=>memo('ページ全体');
bar.querySelector('#er').onclick=()=>{if(n()&&confirm('書いた修正を全部消して、元に戻しますか？')){D={t:{},m:[]};save();els.forEach((e,i)=>{e.innerHTML=e._h;mark(e,i)})}};
bar.querySelector('#ec').onclick=async e=>{if(!n()){alert('まだ直した所がありません');return}let ok=1;try{await navigator.clipboard.writeText(out())}catch(_){const a=document.createElement('textarea');a.value=out();a.style.cssText='position:fixed;top:0;opacity:0';document.body.append(a);a.select();ok=document.execCommand('copy');a.remove()}e.target.textContent=ok?'コピーしました':'コピーできませんでした';setTimeout(()=>e.target.textContent='まとめてコピー',1800)};
draw()})();
