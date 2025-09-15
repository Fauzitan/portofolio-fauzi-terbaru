// script.js - Portfolio Features

// Typing animation
const roles = ['Research & Development', 'Product Developer', 'Packaging Designer', 'Quality Control'];
let ri = 0, ci = 0, forward = true; const tgt = document.getElementById('typing');
function tick(){
  const txt = roles[ri];
  if(forward){
    ci++;
    if(ci>txt.length){forward=false;setTimeout(tick,900);return}
  } else {
    ci--;
    if(ci<0){forward=true;ri=(ri+1)%roles.length;setTimeout(tick,200);return}
  }
  tgt.textContent = txt.slice(0,ci);
  setTimeout(tick, forward?120:60);
}
tick();

// Dark mode toggle
const themeBtn = document.getElementById('themeToggle');
function setTheme(dark){document.documentElement.setAttribute('data-theme', dark? 'dark' : 'light'); themeBtn.textContent = dark? 'Toggle Light' : 'Toggle Dark';}
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(prefersDark);
themeBtn.addEventListener('click',()=>{
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  setTheme(!isDark);
});

// Scrollspy for nav links
const links = document.querySelectorAll('#navLinks a');
const sections = Array.from(links).map(l=>document.querySelector(l.getAttribute('href')));
function onScroll(){
  const fromTop = window.scrollY + 70;
  sections.forEach((sec,i)=>{
    if(!sec) return;
    if(sec.offsetTop <= fromTop && sec.offsetTop + sec.offsetHeight > fromTop){
      links.forEach(x=>x.classList.remove('active')); links[i].classList.add('active');
    }
  })
}
window.addEventListener('scroll', onScroll);
onScroll();

// Download CV button
document.getElementById('downloadCv').addEventListener('click', ()=>{window.location.href='content.pdf'});
