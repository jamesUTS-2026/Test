document.querySelectorAll('.panel').forEach(panel => {
  const imagesContainer = panel.querySelector('.images');
  if (!imagesContainer) return;

  // Wrap images in a row
  const imgRow = document.createElement('div');
  imgRow.classList.add('images-row');

  while (imagesContainer.firstChild) {
    imgRow.appendChild(imagesContainer.firstChild);
  }
  imagesContainer.appendChild(imgRow);

  // Buttons
  const btnLeft = document.createElement('button');
  btnLeft.classList.add('carousel-btn', 'left');
  btnLeft.innerHTML = '&#10094;';

  const btnRight = document.createElement('button');
  btnRight.classList.add('carousel-btn', 'right');
  btnRight.innerHTML = '&#10095;';

  imagesContainer.appendChild(btnLeft);
  imagesContainer.appendChild(btnRight);

  let currentIndex = 0;
  const totalImages = imgRow.children.length;

  function showSlide(index) {
    const offset = -index * imgRow.children[0].offsetWidth - index * 20; // 20px gap
    imgRow.style.transform = `translateX(${offset}px)`;
  }

  btnRight.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalImages; // wrap forward
    showSlide(currentIndex);
  });

  btnLeft.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + totalImages) % totalImages; // wrap backward
    showSlide(currentIndex);
  });

  // Initial display
  showSlide(currentIndex);
});