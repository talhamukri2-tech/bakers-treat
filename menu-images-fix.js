const menuTheme = document.createElement('link');
menuTheme.rel = 'stylesheet';
menuTheme.href = 'menu-brand-theme.css';
document.head.appendChild(menuTheme);

document.addEventListener('DOMContentLoaded', () => {
  const images = {
    cakes: 'assets/images/menu-cakes.png',
    desserts: 'assets/images/menu-pastries-desserts.png',
    brownies: 'assets/images/menu-brownies-cookies.png',
    savouries: 'assets/images/menu-breads-savouries.png'
  };
  const hero = document.querySelector('.menu-hero');
  const image = images[document.body.dataset.menu];
  if (hero && image) hero.style.backgroundImage = `url('${image}')`;
});
