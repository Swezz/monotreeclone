
document.getElementById('year').textContent = new Date().getFullYear();
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.querySelector('.main-nav');
menuToggle && menuToggle.addEventListener('click', ()=>{
  if(mainNav.style.display === 'flex'){ mainNav.style.display = ''; }
  else { mainNav.style.display = 'flex'; mainNav.style.flexDirection = 'column'; mainNav.style.position='absolute'; mainNav.style.top='68px'; mainNav.style.right='20px'; mainNav.style.background='rgba(2,6,23,0.8)'; mainNav.style.padding='12px'; mainNav.style.borderRadius='10px'; }
});

// Simple testimonials carousel
const testimonials = [
  { quote: 'Monotree helped create a community across our restaurants. It\'s great to collaborate with Monotree; it\'s dynamic, and we brainstorm about features, possibilities, and the industry as a whole.', meta: 'Mia Birk — Restaurantchef, Madklubben' },
  { quote: 'We launched our app in the autumn of 2021 and I honestly cannot understand how we could run our business beforehand.', meta: 'Karina Harbo Jensen — CMO, Familien Bühlmann' },
  { quote: 'Switching to Monotree has been exclusively positive! The implementation process has been smooth.', meta: 'Kristine Warp — Head of HR, Dyreparken' }
];
let idx = 0;
const tQuote = document.getElementById('t-quote');
const tMeta = document.querySelector('.t-meta');
function renderTest(i){ tQuote.textContent = '"' + testimonials[i].quote + '"'; tMeta.textContent = testimonials[i].meta; }
document.getElementById('nextTest').addEventListener('click', ()=>{ idx = (idx+1) % testimonials.length; renderTest(idx); });
document.getElementById('prevTest').addEventListener('click', ()=>{ idx = (idx-1 + testimonials.length) % testimonials.length; renderTest(idx); });
renderTest(0);

// Book demo buttons - open a simple prompt
document.getElementById('book-demo').addEventListener('click', ()=>alert('Book a demo — replace this with your modal logic'));
['bookDemoTop','bookDemoBottom'].forEach(id=>{ const el = document.getElementById(id); if(el) el.addEventListener('click', ()=>alert('Book a demo — replace this with your modal logic')) });
