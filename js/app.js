;


// hero slider (Swiper)
(() => {
  const sliderEl = document.querySelector('.js-hero-swiper');
  if (!sliderEl) return;
  if (typeof Swiper === 'undefined') return;

  const heroSlide = sliderEl.closest('.hero__slide');
  if (!heroSlide) return;

  const navBtns = heroSlide.querySelectorAll('.hero__nav .hero__icon-btn');
  const prevEl = navBtns[0] || null;
  const nextEl = navBtns[1] || null;

  const dots = Array.from(heroSlide.querySelectorAll('.hero__dot'));
  const activeDotIndex = Math.max(0, dots.findIndex(d => d.classList.contains('is-active')));

  const swiper = new Swiper(sliderEl, {
    slidesPerView: 1,
    speed: 600,
    initialSlide: activeDotIndex,
    loop: true,
    navigation: {
      prevEl,
      nextEl,
    },
  });

  const syncDots = (index) => {
    dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
  };

  syncDots(swiper.realIndex);

  swiper.on('slideChange', () => {
    syncDots(swiper.realIndex);
  });

  dots.forEach((dot, i) => {
    dot.setAttribute('role', 'button');
    dot.setAttribute('tabindex', '0');
    dot.setAttribute('aria-label', `Перейти к слайду ${i + 1}`);
    dot.addEventListener('click', () => swiper.slideToLoop(i));
    dot.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        swiper.slideToLoop(i);
      }
    });
  });
})();




/* HOTSPOTS INTERACTION */
document.querySelectorAll('.hotspot').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.getElementById('building-modal').classList.add('active');
  });
});

document.querySelector('.hotspots__close').addEventListener('click',()=>{
  document.getElementById('building-modal').classList.remove('active');
});


