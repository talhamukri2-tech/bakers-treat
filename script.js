const nav=document.querySelector('#nav');
document.querySelector('#menuButton').addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));
const modal=document.querySelector('#orderModal');
document.querySelectorAll('.order-btn').forEach(button=>button.addEventListener('click',()=>modal.classList.add('show')));
document.querySelector('#closeModal').addEventListener('click',()=>modal.classList.remove('show'));
modal.addEventListener('click',event=>{if(event.target===modal)modal.classList.remove('show')});
document.addEventListener('keydown',event=>{if(event.key==='Escape')modal.classList.remove('show')});
const reviews=[
  ['“The Belgium chocolate cake was absolutely amazing and fresh. Both my family and I loved it!”','Sejal M · Google review · Nerul'],
  ['“The cake was very delicious and very fresh. Would definitely recommend Baker’s Treat.”','Sakshi Sanas · Zomato · Vashi'],
  ['“Very fresh and moist. Amazing desserts—do visit this place.”','Dimple Panchal · Zomato · Vashi'],
  ['“The cake was soft and fresh. It was rich, chocolaty and beautiful. Totally loved it.”','Rambling Spoon · Zomato · Kharghar'],
  ['“The cake was delicious! It was so soft and fluffy.”','Anand Patnaik · Zomato · Kharghar'],
  ['“The Palmiers Cookies were flaky, buttery and perfectly sweet.”','Akash Sayare · Magicpin · Nerul'],
  ['“The combination of sweetness and crunch was perfection. Highly recommend!”','Yuvraj Juneja · Magicpin · Nerul'],
  ['“Perfectly moist, perfectly decorated, no over-using of cream and good-quality frosting.”','Garima Karnwal · District · Kharghar'],
  ['“Every pastry and cake here is amazing. My favourite is the fruit cake.”','Raghu · District · Nerul']
];
let currentReview=0;
function renderReview(){document.querySelector('#reviewText').textContent=reviews[currentReview][0];document.querySelector('#reviewName').textContent=reviews[currentReview][1]}
renderReview();
document.querySelector('#nextReview').addEventListener('click',()=>{currentReview=(currentReview+1)%reviews.length;renderReview()});
document.querySelector('#prevReview').addEventListener('click',()=>{currentReview=(currentReview+reviews.length-1)%reviews.length;renderReview()});
setInterval(()=>{currentReview=(currentReview+1)%reviews.length;renderReview()},6000);
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(element=>observer.observe(element));
const heroSlides=[...document.querySelectorAll('.hero-slide')];
const heroDots=[...document.querySelectorAll('.slide-dots button')];
let currentHero=0;
function showHero(index){currentHero=index;heroSlides.forEach((slide,i)=>slide.classList.toggle('active',i===index));heroDots.forEach((dot,i)=>dot.classList.toggle('active',i===index))}
heroDots.forEach((dot,index)=>dot.addEventListener('click',()=>showHero(index)));
setInterval(()=>showHero((currentHero+1)%heroSlides.length),2000);
const storeButtons=[...document.querySelectorAll('.store-select')];
const storeMap=document.querySelector('#storeMap');
const storeMapTitle=document.querySelector('#storeMapTitle');
const storeMapAddress=document.querySelector('#storeMapAddress');
const storeMapLink=document.querySelector('#storeMapLink');
storeButtons.forEach(button=>button.addEventListener('click',()=>{
  storeButtons.forEach(item=>item.classList.toggle('active',item===button));
  storeMap.src=`https://www.google.com/maps?q=${encodeURIComponent(button.dataset.query)}&output=embed`;
  storeMap.title=`Map showing Baker's Treat ${button.dataset.title}`;
  storeMapTitle.textContent=button.dataset.title;
  storeMapAddress.textContent=button.dataset.address;
  storeMapLink.href=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(button.dataset.query)}`;
}));
