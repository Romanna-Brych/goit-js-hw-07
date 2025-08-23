const formEl = document.querySelector('.login-form');

formEl.addEventListener('submit', handleSubmit);
function handleSubmit(event) {
  event.preventDefault();
  const elements = event.target.elements;
  const emailValue = elements.email.value.trim();
  const passwordValue = elements.password.value.trim();
  if (emailValue === '' || passwordValue === '') {
    alert('All form fields must be filled in');
    return;
  }
  console.log({
    [elements.email.name]: emailValue,
    [elements.password.name]: passwordValue,
  });
  formEl.reset();
}
