const themeButton = document.querySelector('#themeToggle');

themeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});