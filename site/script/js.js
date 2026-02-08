
window.addEventListener('load', function () {
  const preloader = document.getElementById('preloader');
  const body = document.body;

  setTimeout(function () {
    preloader.classList.add('hidden');
    body.classList.remove('preloader-active');
    body.classList.add('preloader-removed');

    setTimeout(function () {
      preloader.style.display = 'none';
    }, 300);
  }, 1500);
});

document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    const preloader = document.getElementById('preloader');
    const body = document.body;

    if (preloader && !preloader.classList.contains('hidden')) {
      preloader.classList.add('hidden');
      body.classList.remove('preloader-active');
      body.classList.add('preloader-removed');

      setTimeout(function () {
        preloader.style.display = 'none';
      }, 300);
    }
  }, 2000);
});

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger-menu');
  const mobileMenu = document.getElementById('mobileMenu');
  const body = document.body;
  const dropdownItems = document.querySelectorAll('.mobile-nav__item[data-dropdown]');

  // Открытие/закрытие бургер-меню
  burger.addEventListener('click', () => {
    burger.classList.toggle('is-active');
    mobileMenu.classList.toggle('mobile-menu--open');
    body.classList.toggle('no-scroll');
  });

  // Закрытие меню при клике на ссылку без подменю
  document.querySelectorAll('.mobile-nav__link:not(.has-dropdown)').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('is-active');
      mobileMenu.classList.remove('mobile-menu--open');
      body.classList.remove('no-scroll');
    });
  });

  // Обработка выпадающих меню в мобильной версии
  dropdownItems.forEach(item => {
    const link = item.querySelector('.mobile-nav__link');

    link.addEventListener('click', (e) => {
      const isOpen = item.classList.contains('is-open');

      // 1-й тап — открыть дропдаун
      if (!isOpen) {
        e.preventDefault();

        dropdownItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('is-open');
          }
        });

        item.classList.add('is-open');
      }
      // 2-й тап — переход по ссылке (ничего не блокируем)
    });
  });

  // Закрытие меню при клике вне его (на затемненную область)
  mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
      burger.classList.remove('is-active');
      mobileMenu.classList.remove('mobile-menu--open');
      body.classList.remove('no-scroll');
    }
  });

  // Закрытие меню при нажатии ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('mobile-menu--open')) {
      burger.classList.remove('is-active');
      mobileMenu.classList.remove('mobile-menu--open');
      body.classList.remove('no-scroll');
    }
  });

  // Переключение языков в мобильном меню
  document.querySelectorAll('.mobile-language-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mobile-language-btn').forEach(b => {
        b.classList.remove('active');
      });
      btn.classList.add('active');
    });
  });

  // Переключение языков в десктопном хедере
  document.querySelectorAll('.language-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.language-btn').forEach(b => {
        b.classList.remove('active');
      });
      btn.classList.add('active');
    });
  });
});

// // Получить кнопку:
// const myButton = document.getElementById("myBtn");

// // Когда пользователь прокручивает вниз 20px от верхней части документа, покажите кнопку
// window.onscroll = function () { scrollFunction() };

// function scrollFunction() {
//   if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
//     myButton.classList.add('show');
//   } else {
//     myButton.classList.remove('show');
//   }
// }

// // Когда пользователь нажимает на кнопку, прокрутите до верхней части документа
// function topFunction() {
//   // Плавная прокрутка
//   window.scrollTo({
//     top: 0,
//     behavior: 'smooth'
//   });

//   // Добавляем анимацию клика
//   myButton.style.transform = 'scale(0.9)';
//   setTimeout(() => {
//     myButton.style.transform = '';
//   }, 150);
// }

// // Инициализация
// scrollFunction(); // Проверяем начальную позицию


// Переключение языка в футере
document.querySelectorAll('.language-btn').forEach(button => {
  button.addEventListener('click', function () {
    // Убираем активный класс у всех кнопок
    document.querySelectorAll('.language-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    // Добавляем активный класс текущей кнопке
    this.classList.add('active');

    // Получаем выбранный язык
    const lang = this.textContent.trim();

    // Показываем уведомление
    showLanguageChangeMessage(lang);
  });
});


// slider 1

const swiper1 = new Swiper('.swiper1', {
  loop: true,

  pagination: {
    el: '.swiper-pagination1',
    clickable: true,

    renderBullet: function (index, className) {
      return `
        <span class="${className}">
          ${index + 1}
        </span>
      `;
    },
  },

  navigation: {
    nextEl: '.arrow-next1',
    prevEl: '.arrow-prev1',
  },
});

// slider 2
const swiper2 = new Swiper('.swiper2', {
  slidesPerView: 'auto',   
  spaceBetween: 32, 
  loop: false,   
  centeredSlides: false,

  navigation: {
    nextEl: '.arrow-next2',
    prevEl: '.arrow-prev2',
  },
});


// slider 3

const swiper = new Swiper('.swiper3', {
  slidesPerView: 'auto',
  spaceBetween: 32,
  loop: false,
  centeredSlides: false,

  navigation: {
    nextEl: '.arrow-next3',
    prevEl: '.arrow-prev3',
  },
});


// slider 4

const swiper4 = new Swiper('.swiper4', {
  slidesPerView: 'auto',
  spaceBetween: 32,    
  loop: false,       
  centeredSlides: false,

  navigation: {
    nextEl: '.arrow-next4',
    prevEl: '.arrow-prev4',
  },
});

// Оптимизация изображений для адаптива
function optimizeImagesForViewport() {
  const images = document.querySelectorAll('img[src*="images/"]');
  const viewportWidth = window.innerWidth;

  images.forEach(img => {
    const src = img.getAttribute('src');

    // Для мобильных - загружаем облегченные версии если есть
    if (viewportWidth <= 768 && !src.includes('mobile')) {
      // Можно добавить логику для lazy loading и srcset
      if (img.dataset.mobileSrc) {
        img.src = img.dataset.mobileSrc;
      }
    }
  });
}

// Адаптивная высота для баннеров
function adjustBannerHeights() {
  const banners = document.querySelectorAll('[class*="adv-block"]');
  const viewportWidth = window.innerWidth;

  banners.forEach(banner => {
    if (viewportWidth <= 768) {
      banner.style.minHeight = '200px';
    } else if (viewportWidth <= 1200) {
      banner.style.minHeight = '250px';
    } else {
      banner.style.minHeight = '';
    }
  });
}

// Инициализация при загрузке и ресайзе
window.addEventListener('load', () => {
  optimizeImagesForViewport();
  adjustBannerHeights();
});

window.addEventListener('resize', () => {
  optimizeImagesForViewport();
  adjustBannerHeights();
});

// Touch-оптимизация для мобильных
if ('ontouchstart' in window) {
  document.addEventListener('touchstart', function (e) {
    const target = e.target.closest('.section-one__left-block, .section-two__card, .section-three__left-block, .section-four-card');

    if (target) {
      target.classList.add('touch-active');

      setTimeout(() => {
        target.classList.remove('touch-active');
      }, 300);
    }
  }, { passive: true });
}

// Оптимизация для планшетов
function optimizeForTablet() {
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const isTablet = viewportWidth >= 768 && viewportWidth <= 1024;
  const isLandscape = isTablet && viewportWidth > viewportHeight;

  if (isTablet) {
    // Адаптация свайперов для планшетов
    const allSwipers = [swiper1, swiper2, swiper3, swiper4];

    allSwipers.forEach((swiper, index) => {
      if (swiper && swiper.params) {
        if (isLandscape) {
          // Настройки для ландшафта
          switch (index) {
            case 0: // swiper1
              swiper.params.slidesPerView = 1;
              break;
            case 1: // swiper2
            case 2: // swiper3
              swiper.params.slidesPerView = 3;
              swiper.params.spaceBetween = 24;
              break;
            case 3: // swiper4
              swiper.params.slidesPerView = 3;
              swiper.params.spaceBetween = 24;
              break;
          }
        } else {
          // Настройки для портрета
          switch (index) {
            case 0: // swiper1
              swiper.params.slidesPerView = 1;
              break;
            case 1: // swiper2
            case 2: // swiper3
              swiper.params.slidesPerView = 2;
              swiper.params.spaceBetween = 16;
              break;
            case 3: // swiper4
              swiper.params.slidesPerView = 2;
              swiper.params.spaceBetween = 16;
              break;
          }
        }

        // Обновляем свайпер
        if (swiper.update) {
          swiper.update();
        }
      }
    });

    // Оптимизация таймера для планшетов
    const timerValues = document.querySelectorAll('.timer-value');
    if (timerValues.length > 0 && isLandscape) {
      timerValues.forEach(value => {
        value.style.fontSize = '36px';
      });
    }

    // Адаптация таблицы событий
    const eventsTable = document.querySelector('.events-table');
    if (eventsTable && !isLandscape) {
      // Для портретной ориентации добавляем data-атрибуты для мобильного отображения
      const tableCells = eventsTable.querySelectorAll('td');
      const headers = ['Дата', 'Название', 'Формат', 'Организатор', 'Место'];

      tableCells.forEach((cell, index) => {
        const headerIndex = index % 5;
        cell.setAttribute('data-label', headers[headerIndex]);
      });
    }
  }
}

// Инициализация при загрузке и изменении размера
window.addEventListener('load', optimizeForTablet);
window.addEventListener('resize', optimizeForTablet);
window.addEventListener('orientationchange', function () {
  setTimeout(optimizeForTablet, 100);
});

// Touch оптимизация для планшетов
if ('ontouchstart' in window) {
  document.addEventListener('touchstart', function (e) {
    // Улучшение touch-событий для таблиц на планшетах
    const tableRow = e.target.closest('.events-table__row');
    if (tableRow && window.innerWidth <= 1024) {
      tableRow.classList.add('touch-active');

      setTimeout(() => {
        tableRow.classList.remove('touch-active');
      }, 300);
    }

    // Улучшение touch-событий для карточек
    const cards = e.target.closest('.section-general__block, .swiper-slide, .allrussian-top');
    if (cards) {
      cards.classList.add('touch-active');

      setTimeout(() => {
        cards.classList.remove('touch-active');
      }, 300);
    }
  }, { passive: true });

  // Предотвращение масштабирования при двойном тапе
  let lastTouchEnd = 0;
  document.addEventListener('touchend', function (e) {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  }, false);
}