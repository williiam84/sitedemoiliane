// ===== Animação ao rolar =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // observer.unobserve(entry.target); // descomente se quiser animar só uma vez
        }
    });
}, {
    threshold: 0.2 // 20% do elemento visível ativa a animação
});

document.querySelectorAll('.animate').forEach(el => observer.observe(el));

// ===== Slider de fotos =====
(function() {
    const slides = document.querySelectorAll('.slides img');
    const dotsContainer = document.querySelector('.dots');
    let currentSlide = 0;

    slides.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if(index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            showSlide(index);
            resetInterval();
        });
        dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    let slideInterval = setInterval(nextSlide, 3000);

    function nextSlide() {
        let next = currentSlide + 1;
        if(next >= slides.length) next = 0;
        showSlide(next);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 3000);
    }
})();

// ===== Slider de avaliações =====
(function() {
    const avaliacoes = document.querySelectorAll('.avaliacao');
    const dotsContainer = document.querySelector('.dots-avaliacoes');
    let currentAvaliacao = 0;

    avaliacoes.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot-avaliacao');
        if(index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            mostrarAvaliacao(index);
            resetIntervalAvaliacao();
        });
        dotsContainer.appendChild(dot);
    });

    const dotsAvaliacao = document.querySelectorAll('.dot-avaliacao');

    function mostrarAvaliacao(index) {
        avaliacoes.forEach(av => av.classList.remove('active'));
        dotsAvaliacao.forEach(dot => dot.classList.remove('active'));

        avaliacoes[index].classList.add('active');
        dotsAvaliacao[index].classList.add('active');
        currentAvaliacao = index;
    }

    let intervalAvaliacao = setInterval(proximaAvaliacao, 5000);

    function proximaAvaliacao() {
        let next = currentAvaliacao + 1;
        if(next >= avaliacoes.length) next = 0;
        mostrarAvaliacao(next);
    }

    function resetIntervalAvaliacao() {
        clearInterval(intervalAvaliacao);
        intervalAvaliacao = setInterval(proximaAvaliacao, 5000);
    }
})();
