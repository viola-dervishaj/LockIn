const slides = document.getElementsByClassName("slide");
const dots = document.getElementsByClassName("dot");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let current = 0;

function showSlide(index) {
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    dots[i].classList.remove("active");
  }
  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

nextBtn.addEventListener("click", function () {
  current = current + 1;
  if (current === slides.length) {
    current = 0;
  }
  showSlide(current);
});

prevBtn.addEventListener("click", function () {
  current = current - 1;
  if (current < 0) {
    current = slides.length - 1; // para te parit shkon te i fundit
  }
  showSlide(current);
});

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", function () {
    current = i;
    showSlide(current);
  });
}

setInterval(function () {
  nextBtn.click();
}, 5000);
