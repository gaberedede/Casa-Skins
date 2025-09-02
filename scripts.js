const prevButton = document.getElementById('prev');
const nextButton = document.getElementById('next');
const items = document.querySelectorAll('.item');
const dots = document.querySelectorAll('.dot');
const numberIndicator = document.querySelector('.numbers');

let active = 0;
const total = items.length;

if (total === 0) {
  
  console.warn('Carousel: nenhum item encontrado');
}

function update(direction = 0) {
  if (total === 0) return;

  console.log('update called, direction=', direction, 'before active=', active);

  
  if (items[active]) items[active].classList.remove('active');
  if (dots[active]) dots[active].classList.remove('active');

  
  if (typeof direction === 'number' && direction !== 0) {
    active = (active + direction + total) % total;
  }

  console.log('update after calc, active=', active);

  
  if (items[active]) items[active].classList.add('active');
  if (dots[active]) dots[active].classList.add('active');
  if (numberIndicator) numberIndicator.textContent = String(active + 1).padStart(2, '0');
}


if (prevButton) prevButton.addEventListener('click', () => { console.log('prev click'); update(-1); });
if (nextButton) nextButton.addEventListener('click', () => { console.log('next click'); update(1); });


update(0);

