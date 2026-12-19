
const menu = document.querySelector('button');
function toggle(open){
  menu.setAttribute('aria-expanded', open);
  document.querySelector('header').classList.toggle('expanded',open)
}
const nav=document.querySelector('nav'); const mobile=matchMedia('(max-width:760px)'); function arrange(){toggle(false); if(mobile.matches)menu.after(nav);else document.querySelector('.phone').before(nav)} mobile.onchange=arrange;arrange();
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}}));
document.querySelectorAll('main section:not(.hero)').forEach(el=>observer.observe(el));
document.addEventListener('click',e => { if (!menu.contains(e.target)) toggle(false) });
document.addEventListener('keydown',e => { if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){toggle(false);menu.focus()} });

document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
const p=b.previousElementSibling
try{await navigator.clipboard.writeText(p.textContent);b.textContent='Текст скопирован'}
catch{const r=document.createRange();r.selectNodeContents(p);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Текст выделен для копирования'}
})
