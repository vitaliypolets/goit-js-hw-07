const formEl = document.querySelector('.login-form');

formEl.addEventListener('submit', (event) => {
  event.preventDefault(); // щоб сторінка не перезавантажувалась

  const { email, password } = event.currentTarget.elements;

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  // Перевірка на порожні поля
  if (emailValue === '' || passwordValue === '') {
    alert('All form fields must be filled in');
    return;
  }

  // Формуємо об'єкт даних форми
  const formData = {
    email: emailValue,
    password: passwordValue,
  };

  console.log(formData);

  // Очищаємо форму
  formEl.reset();
});
