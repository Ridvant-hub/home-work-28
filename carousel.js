// Константи
const SLIDES_COUNT = document.querySelectorAll('.slide').length;
const CODE_ARROW_LEFT = 'ArrowLeft';
const CODE_ARROW_RIGHT = 'ArrowRight';
const CODE_SPACE = 'Space';
const FA_PAUSE = '<i class="fas fa-pause"></i>';
const FA_PLAY = '<i class="fas fa-play"></i>';
const TIMER_INTERVAL = 2000;

// Змінні
let currentSlide = 0;
let isPlaying = true;
let timerId = null;
let swipeStartX = 0;
let swipeEndX = 0;

// Отримання елементів DOM
const slidesContainer = document.querySelector('#slides-container');
const slides = document.querySelectorAll('.slide');
const indicatorsContainer = document.querySelector('#indicators-container');
const indicators = document.querySelectorAll('.indicator');
const pauseBtn = document.querySelector('#pause-btn');
const prevBtn = document.querySelector('#prev-btn');
const nextBtn = document.querySelector('#next-btn');

// Функція переходу до слайду
function goToSlide(index) {
    // Видалення класу active з поточного слайду та індикатора
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');

    // Оновлення індексу поточного слайду
    currentSlide = index;

    // Додавання класу active до нового слайду та індикатора
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// Функція переходу до наступного слайду
function nextSlide() {
    const nextIndex = (currentSlide + 1) % SLIDES_COUNT;
    goToSlide(nextIndex);
}

// Функція переходу до попереднього слайду
function prevSlide() {
    const prevIndex = (currentSlide - 1 + SLIDES_COUNT) % SLIDES_COUNT;
    goToSlide(prevIndex);
}

// Функція запуску автоматичного перемикання
function startAutoPlay() {
    if (!isPlaying) {
        isPlaying = true;
        pauseBtn.innerHTML = FA_PAUSE;
        timerId = setInterval(nextSlide, TIMER_INTERVAL);
    }
}

// Функція зупинки автоматичного перемикання
function stopAutoPlay() {
    if (isPlaying) {
        isPlaying = false;
        pauseBtn.innerHTML = FA_PLAY;
        clearInterval(timerId);
        timerId = null;
    }
}

// Обробник кнопки паузи/відтворення
function pausePlayHandler() {
    if (isPlaying) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
}

// Обробник кнопки наступного слайду
function nextHandler() {
    nextSlide();
    stopAutoPlay();
}

// Обробник кнопки попереднього слайду
function prevHandler() {
    prevSlide();
    stopAutoPlay();
}

// Обробник кліку на індикатор
function indicatorClickHandler(event) {
    if (event.target.classList.contains('indicator')) {
        const slideIndex = parseInt(event.target.getAttribute('data-slide-to'));
        goToSlide(slideIndex);
        stopAutoPlay();
    }
}

// Обробник натискання клавіші
function keydownHandler(event) {
    if (event.code === CODE_ARROW_LEFT) {
        prevSlide();
        stopAutoPlay();
    } else if (event.code === CODE_ARROW_RIGHT) {
        nextSlide();
        stopAutoPlay();
    } else if (event.code === CODE_SPACE) {
        event.preventDefault();
        pausePlayHandler();
    }
}

// Обробник початку свайпу
function swipeStartHandler(event) {
    if (event instanceof MouseEvent) {
        swipeStartX = event.clientX;
    } else if (event instanceof TouchEvent) {
        swipeStartX = event.touches[0].clientX;
    }
}

// Обробник кінця свайпу
function swipeEndHandler(event) {
    if (event instanceof MouseEvent) {
        swipeEndX = event.clientX;
    } else if (event instanceof TouchEvent) {
        swipeEndX = event.changedTouches[0].clientX;
    }

    const swipeDistance = swipeEndX - swipeStartX;

    if (swipeDistance > 100) {
        // Свайп вправо - попередній слайд
        prevSlide();
        stopAutoPlay();
    } else if (swipeDistance < -100) {
        // Свайп вліво - наступний слайд
        nextSlide();
        stopAutoPlay();
    }

    swipeStartX = 0;
    swipeEndX = 0;
}

// Функція ініціалізації
function init() {
    // Навішування обробників на кнопки
    pauseBtn.addEventListener('click', pausePlayHandler);
    prevBtn.addEventListener('click', prevHandler);
    nextBtn.addEventListener('click', nextHandler);

    // Навішування обробника на індикатори (з делегуванням)
    indicatorsContainer.addEventListener('click', indicatorClickHandler);

    // Навішування обробників свайпу на контейнер слайдів
    // Для миші (desktop)
    slidesContainer.addEventListener('mousedown', swipeStartHandler);
    slidesContainer.addEventListener('mouseup', swipeEndHandler);

    // Для сенсорних пристроїв (mobile)
    slidesContainer.addEventListener('touchstart', swipeStartHandler);
    slidesContainer.addEventListener('touchend', swipeEndHandler);

    // Навішування обробника клавіатури на документ
    document.addEventListener('keydown', keydownHandler);

    // Запуск автоматичного перемикання
    timerId = setInterval(nextSlide, TIMER_INTERVAL);
}

// Запуск карусельного слайдера
init();

