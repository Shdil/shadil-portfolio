document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll(".fade-in");

    function checkVisibility() {
        const triggerBottom = window.innerHeight * 0.85;

        elements.forEach(el => {
            const boxTop = el.getBoundingClientRect().top;
            if (boxTop < triggerBottom) {
                el.classList.add("show");
            } else {
                el.classList.remove("show"); // So it re-animates every scroll
            }
        });
    }

    window.addEventListener("scroll", checkVisibility);
    checkVisibility(); // Run on page load
});


// section three
// Select all elements with fade-in animation
const fadeElements = document.querySelectorAll('.fade-in');

function revealOnScroll() {
  const triggerPoint = window.innerHeight * 0.85;
  
  fadeElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < triggerPoint) {
      el.classList.add('show');
    }
  });
}

// Trigger on scroll and on page load
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);


// myskills


