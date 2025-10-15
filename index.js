const checkbox = document.getElementById('burger');
  const menu = document.querySelector('.menu-bar');
  checkbox.addEventListener('change', () => {
    menu.style.display = checkbox.checked ? 'block' : 'none';
  });