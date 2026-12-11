
const $=s=>document.querySelectorAll(s),menu=document.getElementById('menu'),links=document.querySelector('.links');
menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('open'));
if('IntersectionObserver'in window){document.documentElement.classList.add('js');const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));$('.rv').forEach(e=>o.observe(e))}
const s=$('.arch .ph');let i=0;
if(s.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{s[i].classList.remove('on');i=(i+1)%s.length;s[i].classList.add('on')},matchMedia('(max-width:900px)').matches?1000:4000);
$('.gal img').forEach(g=>g.onclick=()=>{const d=document.createElement('div');d.id='lb';d.append(g.cloneNode());d.onclick=()=>d.remove();document.body.append(d)});
const send=t=>location.href='https://wa.me/918670132716?text='+encodeURIComponent(t);
$('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();let t=f.dataset.wa||'I want to donate to Hopebridge Foundation';
if(f.id==='don')t+='\nAmount: ₹'+(document.getElementById('amt').value||new FormData(f).get('a'));
new FormData(f).forEach((v,k)=>{if(k!=='a'&&v)t+='\n'+k+': '+v});send(t)});
$('.copy').forEach(b=>b.onclick=()=>navigator.clipboard.writeText(b.dataset.c).then(()=>b.textContent='Copied'));
const don=document.getElementById('don');
if(don){const q=new URLSearchParams(location.search),amt=document.getElementById('amt'),p=q.get('p');
if(q.get('amt'))amt.value=q.get('amt');if(p)don.querySelector('select').add(new Option(p,p,true,true));
don.querySelectorAll('[name=a]').forEach(r=>r.onchange=()=>amt.value='')}
if(matchMedia('(min-width:901px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const d=$('.dbg i');let n=0;
if(d.length)setInterval(()=>{d[n].classList.remove('on');n=(n+1)%d.length;d[n].classList.add('on')},4000)}