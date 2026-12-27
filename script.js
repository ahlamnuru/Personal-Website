const themeButton = document.querySelector('#themeToggle');

themeButton.addEventListener('click', function() {
  const isDark = document.body.classList.toggle('dark');
  themeButton.textContent = isDark ? '☀️' : '🌙';
});