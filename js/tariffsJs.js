document.addEventListener('DOMContentLoaded', function() {
  const monthsInput = document.getElementById('months');
  const totalElement = document.getElementById('total');
  
  if (monthsInput && totalElement) {
    let selectedPrice = 35; // Базовый тариф
    
    function calculateTotal() {
      const months = parseInt(monthsInput.value) || 1;
      const total = months * selectedPrice;
      totalElement.textContent = total;
    }
    
    // Изменение месяцев
    monthsInput.addEventListener('input', calculateTotal);
    
    // Выбор тарифа
    document.querySelectorAll('.select-tariff').forEach(button => {
      button.addEventListener('click', function() {
        const card = this.closest('.tariff-card');
        if (card) {
          selectedPrice = parseInt(card.getAttribute('data-price')) || 35;
          calculateTotal();
        }
      });
    });
    
    // Первый расчёт
    calculateTotal();
  }
});
document.querySelectorAll('.select-tariff').forEach(button => {
button.addEventListener('click', function() { 
  const currentCard = this.closest('.tariff-card');
  
  document.querySelectorAll('.tariff-card').forEach(card => {
    card.classList.remove('selected');
  });
  
    currentCard.classList.add('selected');
  
  selectedPrice = parseInt(currentCard.getAttribute('data-price')) || 35;
  calculateTotal();
});
});