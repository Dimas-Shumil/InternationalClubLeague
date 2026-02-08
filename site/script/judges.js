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


document.addEventListener('DOMContentLoaded', function() {
            // Добавление новой строки
            document.getElementById('addRowBtn').addEventListener('click', function() {
                const tableBody = document.querySelector('.main-judges_table .judges-table tbody');
                const newRow = document.createElement('tr');
                
                // Примерные данные для новой строки
                const surnames = ['Козлов', 'Лебедева', 'Соловьев', 'Волкова', 'Зайцев'];
                const names = ['Андрей', 'Татьяна', 'Максим', 'Светлана', 'Артем'];
                const patronymics = ['Иванович', 'Сергеевна', 'Дмитриевич', 'Александровна', 'Владимирович'];
                const regions = ['Республика Башкортостан', 'Пермский край', 'Воронежская область', 'Иркутская область', 'Волгоградская область'];
                const cities = ['Уфа', 'Пермь', 'Воронеж', 'Иркутск', 'Волгоград'];
                const categories = ['category-1', 'category-2', 'category-3', 'category-4', 'category-5'];
                const categoryNames = ['Первая категория', 'Вторая категория', 'Третья категория', 'Четвертая категория', 'Пятая категория'];
                
                const randomIndex = Math.floor(Math.random() * 5);
                
                newRow.innerHTML = `
                    <td>${surnames[randomIndex]} ${names[randomIndex]} ${patronymics[randomIndex]}</td>
                    <td>${regions[randomIndex]}</td>
                    <td>${cities[randomIndex]}</td>
                    <td><span class="category-badge ${categories[randomIndex]}">${categoryNames[randomIndex]}</span></td>
                `;
                
                tableBody.appendChild(newRow);
                
                // Обновляем счетчик записей
                const recordCount = tableBody.children.length;
                document.querySelector('.main-judges_table .stat-item:nth-child(2) span').textContent = `Записей: ${recordCount}`;
            });
            
            // Выделение судей первой категории
            document.getElementById('highlightBtn').addEventListener('click', function() {
                const rows = document.querySelectorAll('.main-judges_table .judges-table tbody tr');
                
                rows.forEach(row => {
                    const categoryCell = row.querySelector('.category-badge');
                    if (categoryCell && categoryCell.classList.contains('category-1')) {
                        row.style.backgroundColor = '#e8f5e9';
                        row.style.fontWeight = '600';
                    }
                });
            });
            
            // Сброс выделения
            document.getElementById('resetBtn').addEventListener('click', function() {
                const rows = document.querySelectorAll('.main-judges_table .judges-table tbody tr');
                
                rows.forEach((row, index) => {
                    row.style.backgroundColor = '';
                    row.style.fontWeight = '';
                });
            });
        });