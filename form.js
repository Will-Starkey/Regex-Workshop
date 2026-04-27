const signupForm = document.getElementById('signup-form');

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const phoneInput = document.getElementById('phone');

  const emailError = document.getElementById('email-error');
  const passwordError = document.getElementById('password-error');
  const phoneError = document.getElementById('phone-error');

  // resetting the error messages
  emailError.textContent = '';
  passwordError.textContent = '';
  phoneError.textContent = '';

  const isValid = true;

  const emailPattern = /\w+@\w+[.]\w+/;
  if (!emailPattern.test(emailInput.value)) {
    emailError.textContent = 'Invalid email format.';
    isValid = false;
  }

  // atleast 6 characters, one letter, one number
  const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;
  if (!passwordPattern.test(passwordInput.value)) {
    passwordError.textContent = 'Invalid password format.';
    isValid = false;
  }

  // 123-456-7890
  const phonePattern = /\d{3}-\d{3}-\d{4}/;
  if (!phonePattern.test(phoneInput.value)) {
    phoneError.textContent = 'Please enter phone in this format: xxx-xxx-xxxx';
    isValid = false;
  }

  if (isValid) {
    alert('Form Submitted Successfully!');
  }
});
