$(function() {
  // Ініціалізація книги
  $("#book").turn({
    width: 800,
    height: 520,
    autoCenter: true,
    display: 'double',
    acceleration: true,
    gradients: true
  });

  // Масив звуків перелистування
  const pageSounds = [
    new Audio('img/page1.wav'),
    new Audio('img/page2.wav'),
    new Audio('img/page3.wav')
  ];

  // Подія: книга починає перелистування сторінки
  $("#book").bind("turning", function(event, page, view) {
    // Вибираємо випадковий звук
    const sound = pageSounds[Math.floor(Math.random() * pageSounds.length)];
    sound.currentTime = 0; // грати від початку
    sound.play();
  });

  // Клік по книзі для перелистування сторінки
  $("#book").on("click", function(e) {
    const bookWidth = $(this).width();
    const clickX = e.pageX - $(this).offset().left;

    // Перегортання сторінки вліво або вправо
    if(clickX < bookWidth / 2){
      $(this).turn('previous');
    } else {
      $(this).turn('next');
    }
  });
});
