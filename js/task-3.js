const inputEl = document.querySelector('#name-input');
const outputEl = document.querySelector('#name-output');

inputEl.addEventListener('input', makeGreetings);
function makeGreetings(event) {
  const name = event.target.value.trim();
  outputEl.textContent = name === '' ? 'Anonymous' : name;
}
