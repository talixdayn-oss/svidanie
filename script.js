const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const startBtn = document.getElementById('startBtn');
const codeInp = document.getElementById('codeInp');
const errorMsg = document.getElementById('errorMsg');
const welcomeScreen = document.getElementById('welcomeScreen');
const mainCard = document.getElementById('mainCard');
const title = document.getElementById('questionTitle');
const text = document.getElementById('questionText');
const heartsContainer = document.getElementById('heartsContainer');
const bgMusic = document.getElementById('bgMusic');

let heartInterval;

// Анимация фоновых сердечек
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.innerHTML = '❤️';
    
    heart.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 15 + 10;
    heart.style.fontSize = size + 'px';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's';
    
    heartsContainer.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Автоматическая маска для ввода даты (ДД.ММ.ГГГГ)
codeInp.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Удаляем всё, кроме цифр
    if (value.length > 2 && value.length <= 4) {
        value = value.slice(0, 2) + '.' + value.slice(2);
    } else if (value.length > 4) {
        value = value.slice(0, 2) + '.' + value.slice(2, 4) + '.' + value.slice(4, 8);
    }
    e.target.value = value;
});

// Проверка даты и открытие
startBtn.addEventListener('click', () => {
    const enteredCode = codeInp.value.trim();

    // Проверяем полную дату рождения
    if (enteredCode === "22.11.2008") {
        errorMsg.style.display = 'none';

        // Включаем музыку
        bgMusic.volume = 1.0; 
        bgMusic.play().catch(err => console.log("Браузер заблокировал звук:", err));
        
        // Запуск сердечек
        heartInterval = setInterval(createHeart, 300);
        
        // Переключение экранов
        welcomeScreen.style.display = 'none';
        mainCard.style.display = 'block';
    } else {
        errorMsg.style.display = 'block';
        codeInp.style.border = '2px solid red';
    }
});

// Побег кнопки "Жоқ" (Защита для iPhone и ПК)
function moveButton() {
    const maxX = 120; 
    const minX = -120;
    const maxY = 70;
    const minY = -70;

    const randomX = Math.floor(Math.random() * (maxX - minX + 1)) + minX;
    const randomY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;

    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
    
    const currentScale = yesBtn.style.transform ? parseFloat(yesBtn.style.transform.replace('scale(', '')) : 1;
    if (currentScale < 1.7) {
        yesBtn.style.transform = `scale(${currentScale + 0.15})`;
    }
}

noBtn.addEventListener('mouseenter', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); 
    moveButton();
});
noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    moveButton();
});

// Финал при нажатии на "Иә"
yesBtn.addEventListener('click', () => {
    noBtn.style.display = 'none';
    yesBtn.style.display = 'none';
    
    title.innerHTML = 'Ура-а-а! Мен өте қуаныштымын!';
    text.innerHTML = 'Керемет таңдау жасадың! Саған ештеңе уайымдаудың қажеті жоқ. Уақытын келіскен соң, мен өзім сол ерекше орынға саған такси шақырып жіберемін. Кездескенше!';
});