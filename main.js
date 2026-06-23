const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');

function roundNumber(num) {
  return Math.round(num * 100) / 100;
}

celsiusInput.addEventListener('input', () => {
  const c = parseFloat(celsiusInput.value);
  if (isNaN(c)) {
    fahrenheitInput.value = '';
    return;
  }
  const f = (c * 9/5) + 32;
  fahrenheitInput.value = roundNumber(f);
});

fahrenheitInput.addEventListener('input', () => {
  const f = parseFloat(fahrenheitInput.value);
  if (isNaN(f)) {
    celsiusInput.value = '';
    return;
  }
  const c = (f - 32) * 5/9;
  celsiusInput.value = roundNumber(c);
});
