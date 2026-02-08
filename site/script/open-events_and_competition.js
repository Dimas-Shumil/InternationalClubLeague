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

// Таймер обратного отсчета до 10 декабря 2026 года С СЕКУНДАМИ
function initCountdownTimerWithSeconds(timerId = '') {
  // Целевая дата: 10 декабря 2026 года, 00:00:00
  const targetDate = new Date('December 10, 2026 00:00:00').getTime();
  
  // Суффикс для id элементов (если на странице несколько таймеров)
  const suffix = timerId ? `-${timerId}` : '';
  
  // Элементы таймера
  const daysElement = document.getElementById(`days${suffix}`);
  const hoursElement = document.getElementById(`hours${suffix}`);
  const minutesElement = document.getElementById(`minutes${suffix}`);
  const secondsElement = document.getElementById(`seconds${suffix}`);
  
  // Если элементы не найдены, выходим
  if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
    console.error('Элементы таймера не найдены');
    return;
  }
  
  // Функция обновления таймера
  function updateTimer() {
    const now = new Date().getTime();
    const timeLeft = targetDate - now;
    
    // Если время вышло
    if (timeLeft < 0) {
      daysElement.textContent = '00';
      hoursElement.textContent = '00';
      minutesElement.textContent = '00';
      secondsElement.textContent = '00';
      return;
    }
    
    // Вычисляем дни, часы, минуты, секунды
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    // Форматируем значения (добавляем ведущий ноль)
    daysElement.textContent = days < 10 ? '0' + days : days;
    hoursElement.textContent = hours < 10 ? '0' + hours : hours;
    minutesElement.textContent = minutes < 10 ? '0' + minutes : minutes;
    secondsElement.textContent = seconds < 10 ? '0' + seconds : seconds;
    
    // Анимация при изменении значений
    animateValue(daysElement, days);
    animateValue(hoursElement, hours);
    animateValue(minutesElement, minutes);
    animateValue(secondsElement, seconds);
  }
  
  // Функция анимации изменения значения
  function animateValue(element, newValue) {
    const currentValue = parseInt(element.textContent);
    
    if (currentValue !== newValue) {
      element.style.transform = 'scale(1.2)';
      element.style.textShadow = '0 0 10px rgba(237, 28, 36, 0.5)';
      
      setTimeout(() => {
        element.style.transform = 'scale(1)';
        element.style.textShadow = 'none';
      }, 200);
    }
  }
  
  // Инициализация таймера
  updateTimer();
  
  // Обновляем таймер каждую секунду
  const timerInterval = setInterval(updateTimer, 1000);
  
  // Возвращаем функцию для очистки (опционально)
  return () => clearInterval(timerInterval);
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  // Для таймера с id -2 (если у вас такой на странице)
  initCountdownTimerWithSeconds('2');
  
  // ИЛИ для таймера без суффикса (если только один таймер на странице)
  // initCountdownTimerWithSeconds();
});