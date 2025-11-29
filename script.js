let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlides() {
  slides.forEach(slide => (slide.style.opacity = "0"));
  index++;
  if (index > slides.length) index = 1;
  slides[index - 1].style.opacity = "1";
  setTimeout(showSlides, 4000); // 4 seconds per slide
}

showSlides();