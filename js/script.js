document.addEventListener('DOMContentLoaded', () => {
  console.log('JS подключен');

  const toggleBtn = document.querySelector('.brands__toggle');
  const list = document.querySelector('.brands__list');
  const text = toggleBtn?.querySelector('.brands__text');

  if (toggleBtn && list) {
    toggleBtn.addEventListener('click', () => {
      list.classList.toggle('show-all');
      toggleBtn.classList.toggle('expanded');
      text.textContent = list.classList.contains('show-all') ? 'Скрыть' : 'Показать всё';
    });
  }

  let brandsSwiper = null;

  const initSwiper = () => {
    if (window.innerWidth < 768) {
      if (!brandsSwiper) {
        brandsSwiper = new Swiper('.brands__slider', {
          slidesPerView: 'auto',
          spaceBetween: 16,
          watchOverflow: false,
          pagination: {
            el: '.brands__dots',
            clickable: true,
          },
          on: {
            init(swiper) {
              swiper.update();
              swiper.pagination.render();
              swiper.pagination.update();
              console.log('Swiper работает');
            },
            slideChange(swiper) {
              console.log('Активный слайд:', swiper.activeIndex);
            }
          }
        });
      }
    } else {
      if (brandsSwiper) {
        brandsSwiper.destroy(true, true);
        brandsSwiper = null;
        console.log('Swiper уничтожен');
      }
    }
  };

  initSwiper();

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initSwiper, 200);
  });
});
