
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
//     if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
//         myButton.classList.add('show');
//     } else {
//         myButton.classList.remove('show');
//     }
// }

// // Когда пользователь нажимает на кнопку, прокрутите до верхней части документа
// function topFunction() {
//     // Плавная прокрутка
//     window.scrollTo({
//         top: 0,
//         behavior: 'smooth'
//     });

//     // Добавляем анимацию клика
//     myButton.style.transform = 'scale(0.9)';
//     setTimeout(() => {
//         myButton.style.transform = '';
//     }, 150);
// }

// // Инициализация
// scrollFunction(); // Проверяем начальную позицию


// Переключение языка в футере
document.querySelectorAll('.language-btn').forEach(button => {
    button.addEventListener('click', function () {
        document.querySelectorAll('.language-btn').forEach(btn => {
            btn.classList.remove('active');
        });

        this.classList.add('active');

        // Получаем выбранный язык
        const lang = this.textContent.trim();

        // Показываем уведомление
        showLanguageChangeMessage(lang);
    });
});

// slider 2

const swiper6 = new Swiper('.swiper6', {
    slidesPerView: 4,
    spaceBetween: 32,

    breakpoints: {
        1720: {
            slidesPerView: 4,
            spaceBetween: 32
        },
        1200: {
            slidesPerView: 3,
            spaceBetween: 24
        },
        768: {
            slidesPerView: 2,
            spaceBetween: 20
        },
        480: {
            slidesPerView: 1.5,
            spaceBetween: 16
        },
        0: {
            slidesPerView: 1,
            spaceBetween: 12
        }
    },

    pagination: {
        el: '.swiper-pagination6',
        clickable: true,
    },

    navigation: {
        nextEl: '.arrow-next6',
        prevEl: '.arrow-prev6',
    },
});


// календарь
const months = [
    'ЯНВАРЬ', 'ФЕВРАЛЬ', 'МАРТ', 'АПРЕЛЬ', 'МАЙ', 'ИЮНЬ',
    'ИЮЛЬ', 'АВГУСТ', 'СЕНТЯБРЬ', 'ОКТЯБРЬ', 'НОЯБРЬ', 'ДЕКАБРЬ'
];

const weekdays = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];

document.querySelectorAll('.calendar').forEach(calendar => {
    const month = +calendar.dataset.month;
    const year = +calendar.dataset.year;
    generateMonth(calendar, year, month);
});

function generateMonth(container, year, month) {
    container.innerHTML = `
        <div class="month">
            <h4 class="month__title">${months[month]} ${year}</h4>

            <div class="weekdays">
                ${weekdays.map((d, i) =>
        `<div class="weekday ${i >= 5 ? 'weekend' : ''}">${d}</div>`
    ).join('')}
            </div>

            <div class="days"></div>
        </div>
    `;

    const daysEl = container.querySelector('.days');

    const firstDay = new Date(year, month, 1);
    const start = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < start; i++) {
        daysEl.insertAdjacentHTML('beforeend', `<div class="day empty"></div>`);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, month, d);
        const isWeekend = date.getDay() === 0 || date.getDay() === 6;

        // Создаем элемент дня
        const dayElement = document.createElement('div');
        dayElement.className = `day ${isWeekend ? 'weekend' : ''}`;
        dayElement.textContent = d;
        
        // Добавляем обработчик клика сразу при создании
        dayElement.addEventListener('click', function() {
            // Убираем активный класс у всех дней
            document.querySelectorAll('.day.active').forEach(d => {
                d.classList.remove('active');
            });
            
            // Добавляем активный класс к кликнутому дню
            this.classList.add('active');
        });
        
        daysEl.appendChild(dayElement);
    }
}

// фильтрация табюлица
document.addEventListener('DOMContentLoaded', () => {
    const titleInput = document.getElementById('filterTitle');
    const organizerInput = document.getElementById('filterOrganizer');
    const placeInput = document.getElementById('filterPlace');
    const yearSelect = document.getElementById('filterYear');

    const rows = document.querySelectorAll('.events-table__row');

    function filterRows() {
        const titleValue = titleInput.value.toLowerCase();
        const organizerValue = organizerInput.value.toLowerCase();
        const placeValue = placeInput.value.toLowerCase();
        const yearValue = yearSelect.value;

        rows.forEach(row => {
            const title = row.dataset.title.toLowerCase();
            const organizer = row.dataset.organizer.toLowerCase();
            const place = row.dataset.place.toLowerCase();
            const year = row.dataset.year;

            let isVisible = true;

            if (titleValue && !title.includes(titleValue)) isVisible = false;
            if (organizerValue && !organizer.includes(organizerValue)) isVisible = false;
            if (placeValue && !place.includes(placeValue)) isVisible = false;
            if (yearValue && year !== yearValue) isVisible = false;

            row.style.display = isVisible ? '' : 'none';
        });
    }

    [titleInput, organizerInput, placeInput, yearSelect].forEach(el => {
        el.addEventListener('input', filterRows);
        el.addEventListener('change', filterRows);
    });
});

document.addEventListener('DOMContentLoaded', () => {
    // все строки таблицы
    const rows = document.querySelectorAll('.events-table__row');

    rows.forEach(row => {
        row.addEventListener('click', () => {
            const href = row.dataset.href;
            if (href) {
                window.location.href = href;
            }
        });
    });
});






// Таймер обратного отсчета до 10 декабря 2026 года
document.addEventListener('DOMContentLoaded', function() {
  // Целевая дата: 10 декабря 2026 года, 00:00:00
  const targetDate = new Date('December 10, 2026 00:00:00').getTime();
  
  // Элементы таймера
  const daysElement = document.getElementById('days');
  const hoursElement = document.getElementById('hours');
  const minutesElement = document.getElementById('minutes');
  
  // Функция обновления таймера
  function updateTimer() {
    const now = new Date().getTime();
    const timeLeft = targetDate - now;
    
    // Если время вышло
    if (timeLeft < 0) {
      daysElement.textContent = '00';
      hoursElement.textContent = '00';
      minutesElement.textContent = '00';
      return;
    }
    
    // Вычисляем дни, часы, минуты
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    
    // Форматируем значения (добавляем ведущий ноль)
    daysElement.textContent = days < 10 ? '0' + days : days;
    hoursElement.textContent = hours < 10 ? '0' + hours : hours;
    minutesElement.textContent = minutes < 10 ? '0' + minutes : minutes;
    
    // Анимация при изменении значений
    animateValue(daysElement, days);
    animateValue(hoursElement, hours);
    animateValue(minutesElement, minutes);
  }
  
  // Функция анимации изменения значения
  function animateValue(element, newValue) {
    const currentValue = parseInt(element.textContent);
    
    if (currentValue !== newValue) {
      element.style.transform = 'scale(1.15)';
      element.style.color = '#ED1C24';
      
      setTimeout(() => {
        element.style.transform = 'scale(1)';
        element.style.color = '';
      }, 300);
    }
  }
  
  // Инициализация таймера
  updateTimer();
  
  // Обновляем таймер каждую секунду
  const timerInterval = setInterval(updateTimer, 1000);
  
  // Очистка интервала при уходе со страницы
  window.addEventListener('beforeunload', () => {
    clearInterval(timerInterval);
  });
});
