document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".hero-slide");
    const dots = document.querySelectorAll(".hero-dot");

    if (slides.length === 0) return;

    let current = 0;
    let interval;

    function showSlide(index) {

        slides.forEach((slide) => {
            slide.classList.remove("active");
        });

        dots.forEach((dot) => {
            dot.classList.remove("active");
        });

        slides[index].classList.add("active");
        dots[index].classList.add("active");

        current = index;
    }

    function nextSlide() {
        const next = (current + 1) % slides.length;
        showSlide(next);
    }

    function startSlider() {
        interval = setInterval(nextSlide, 5000);
    }

    function stopSlider() {
        clearInterval(interval);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            stopSlider();
            startSlider();
        });
    });

    const slider = document.querySelector(".hero-slider");

    if (slider) {
        slider.addEventListener("mouseenter", stopSlider);
        slider.addEventListener("mouseleave", startSlider);
    }

    startSlider();

});