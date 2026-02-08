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


// slider 5

const swiper5 = new Swiper('.swiper5', {
  slidesPerView: 1,
  spaceBetween: 32,
  autoHeight: true,
  

  pagination: {
    el: '.swiper-pagination5',
    clickable: true,
    renderBullet: function (index, className) {
      return `<span class="${className}">${index + 1}</span>`;
    },
  },

  breakpoints: {
    // На мобильных
    320: {
      spaceBetween: 16,
    },
    // На планшетах
    768: {
      spaceBetween: 48,
      slidesPerView: 1,
    },
    // На десктопах
    1200: {
      spaceBetween: 32,
      slidesPerView: 1,
    }
  },


  navigation: {
    nextEl: '.arrow-next5',
    prevEl: '.arrow-prev5',
  },
});



// поиск по id названию клуба и имени 
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('searchForm');
    const athleteSelect = document.getElementById('filterAthlete');
    const clubSelect = document.getElementById('filterClub');
    const idSelect = document.getElementById('filterId');
    const resetBtn = document.getElementById('resetBtn');
    const rows = document.querySelectorAll('.rating-table__row');
    
    const athletes = new Set();
    const clubs = new Set();
    const ids = new Set();
    
    // Собираем данные из атрибутов data-*
    rows.forEach(row => {
        const name = row.getAttribute('data-athlete');
        const id = row.getAttribute('data-id');
        const club = row.getAttribute('data-club');
        
        if (name && name.trim() !== '') athletes.add(name.trim());
        if (club && club.trim() !== '') clubs.add(club.trim());
        if (id && id.trim() !== '') ids.add(id.trim());
    });
    
    // Заполняем select
    fillSelect(athleteSelect, athletes);
    fillSelect(clubSelect, clubs);
    fillSelect(idSelect, ids);
    
    function fillSelect(select, data) {
        // Очищаем существующие опции (кроме первой)
        while (select.options.length > 1) {
            select.remove(1);
        }
        
        // Сортируем данные по алфавиту
        const sortedData = Array.from(data).sort();
        
        sortedData.forEach(value => {
            if (value && value.trim() !== '') {
                const option = document.createElement('option');
                option.value = value.toLowerCase();
                option.textContent = value;
                select.appendChild(option);
            }
        });
    }
    
    // Фильтрация по атрибутам data-*
    function filterRows() {
        const athleteValue = athleteSelect.value.toLowerCase().trim();
        const clubValue = clubSelect.value.toLowerCase().trim();
        const idValue = idSelect.value.toLowerCase().trim();
        
        rows.forEach(row => {
            const rowAthlete = row.getAttribute('data-athlete')?.toLowerCase().trim() || '';
            const rowClub = row.getAttribute('data-club')?.toLowerCase().trim() || '';
            const rowId = row.getAttribute('data-id')?.toLowerCase().trim() || '';
            
            let isVisible = true;
            
            // Применяем фильтры к атрибутам data-*
            if (athleteValue && (!rowAthlete || !rowAthlete.includes(athleteValue))) {
                isVisible = false;
            }
            
            if (clubValue && (!rowClub || !rowClub.includes(clubValue))) {
                isVisible = false;
            }
            
            if (idValue && (!rowId || !rowId.includes(idValue))) {
                isVisible = false;
            }
            
            row.style.display = isVisible ? '' : 'none';
            
            // Аккордеон
            const accordion = row.nextElementSibling;
            if (accordion && (accordion.classList.contains('rating-table__accordion') || 
                accordion.classList.contains('rating-table__accordion--mobile'))) {
                accordion.style.display = isVisible && accordion.classList.contains('open') ? '' : 'none';
            }
        });
        
        if (typeof swiper5 !== 'undefined') {
            setTimeout(() => {
                swiper5.update();
                swiper5.updateAutoHeight();
            }, 100);
        }
    }
    
    form.addEventListener('submit', e => {
        e.preventDefault();
        filterRows();
    });
    
    [athleteSelect, clubSelect, idSelect].forEach(select => {
        select.addEventListener('change', filterRows);
    });
    
    resetBtn.addEventListener('click', () => {
        athleteSelect.value = '';
        clubSelect.value = '';
        idSelect.value = '';
        
        rows.forEach(row => {
            row.style.display = '';
        });
        
        document.querySelectorAll('.rating-table__accordion, .rating-table__accordion--mobile').forEach(acc => {
            acc.classList.remove('open');
            acc.style.display = 'none';
        });
        
        if (typeof swiper5 !== 'undefined') {
            setTimeout(() => {
                swiper5.update();
                swiper5.updateAutoHeight();
            }, 100);
        }
    });
    
    // Инициализация
    filterRows();
});
// Аккордеоны для обеих версий
document.addEventListener('DOMContentLoaded', function() {
    const toggleButtons = document.querySelectorAll('.achievements-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            let row, accordion;
            const isMobile = this.closest('.rating-table__row--mobile') || this.closest('.athlete-mobile');
            
            if (this.classList.contains('achievements-toggle--inside')) {
                accordion = this.closest('.rating-table__accordion');
                row = accordion.previousElementSibling;
            } else if (isMobile) {
                row = this.closest('.rating-table__row--mobile');
                accordion = row.nextElementSibling;
            } else {
                row = this.closest('.rating-table__row');
                accordion = row.nextElementSibling;
            }
            
            if (!accordion) return;
            
            // Закрыть другие
            document.querySelectorAll('.rating-table__accordion, .rating-table__accordion--mobile').forEach(other => {
                if (other !== accordion) {
                    other.classList.remove('open');
                    other.style.display = 'none';
                    resetToggleButton(other);
                }
            });
            
            // Переключить текущий
            const isOpen = accordion.classList.toggle('open');
            accordion.style.display = isOpen ? '' : 'none';
            
            // Обновить кнопки
            updateToggleButtons(row, accordion, isOpen);
            
            if (typeof swiper5 !== 'undefined') {
                setTimeout(() => {
                    swiper5.updateAutoHeight();
                    swiper5.update();
                }, 350);
            }
        });
    });
    
    function resetToggleButton(accordion) {
        const row = accordion.previousElementSibling;
        if (!row) return;
        
        const buttons = [
            row.querySelector('.achievements-toggle:not(.achievements-toggle--inside)'),
            accordion.querySelector('.achievements-toggle--inside')
        ].filter(Boolean);
        
        buttons.forEach(btn => {
            const text = btn.querySelector('.toggle-text');
            const arrow = btn.querySelector('.arrow, .icon-down');
            if (text) text.textContent = 'достижения';
            if (arrow) arrow.style.display = 'inline-block';
        });
    }
    
    function updateToggleButtons(row, accordion, isOpen) {
        const buttons = [
            row.querySelector('.achievements-toggle:not(.achievements-toggle--inside)'),
            accordion.querySelector('.achievements-toggle--inside')
        ].filter(Boolean);
        
        buttons.forEach(btn => {
            const text = btn.querySelector('.toggle-text');
            const arrow = btn.querySelector('.arrow, .icon-down');
            if (text) text.textContent = isOpen ? 'скрыть достижения' : 'достижения';
            if (arrow) arrow.style.display = isOpen ? 'none' : 'inline-block';
        });
    }
});