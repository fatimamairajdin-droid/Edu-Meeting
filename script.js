const pageItems = document.querySelectorAll('.pagination ul li');

pageItems.forEach((item) => {
  item.addEventListener('click', (e) => {
    e.preventDefault(); // Prevents the page from jumping to the top
    
    // Remove 'active' class from all buttons
    pageItems.forEach((btn) => btn.classList.remove('active'));
    
    // Add 'active' class to the clicked button
    item.classList.add('active');
  });
});
