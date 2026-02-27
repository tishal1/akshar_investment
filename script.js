const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let index = 0;
let intervalTime = 4000; // 4 seconds
let autoSlide;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('active'));
  slides[i].classList.add('active');
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

nextBtn.onclick = () => {
  nextSlide();
  resetAutoPlay();
};

prevBtn.onclick = () => {
  prevSlide();
  resetAutoPlay();
};

function startAutoPlay() {
  autoSlide = setInterval(nextSlide, intervalTime);
}

function resetAutoPlay() {
  clearInterval(autoSlide);
  startAutoPlay();
}

showSlide(index);
startAutoPlay();

//chat Bot//

const bubble = document.getElementById("chatBubble");
const tooltip = document.getElementById("chatTooltip");
const windowBox = document.getElementById("chatWindow");

let step = 0;

bubble.addEventListener("click", () => {
  if (step === 0) {
    tooltip.classList.add("show");
    step = 1;
  } else {
    tooltip.classList.remove("show");
    windowBox.classList.add("active");
    bubble.style.display = "none";
  }
});

function closeChat() {
  windowBox.classList.remove("active");
  bubble.style.display = "flex";
  step = 0;
}

