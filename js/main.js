//ПЛАВНАЯ ПРОКРУТКА
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      if (this.getAttribute('href').startsWith('http') || 
          this.getAttribute('href').includes('.html')) {
        return;
      }
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

//ЭФФЕКТ ПРИ НАВЕДЕНИИ НА КАРТОЧКИ

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
  });
  
  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
  });
});
const form = document.querySelector('.contact-form form');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  
  // Проверка имени
  if (name.length < 2) {
    alert('Имя должно быть не короче 2 символов');
    return;
  }
  
  // Проверка телефона
  if (phone.trim() === '') {
    alert('Введите телефон');
    return;
  }
  
  // Проверка email
  if (!email.includes("@")) {
    alert('Введите корректный email');
    return;
  }
  
  // Проверка сообщения
  if (message.length < 10) {
    alert('Сообщение должно быть не короче 10 символов');
    return;
  }
  
  // Если всё ок
  form.reset();
  alert('Форма отправлена!');
});