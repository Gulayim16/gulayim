// 1. Rejimni almashtirish
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// 2. Tilni almashtirish
const translations = {
    uz: { nav_home: "Asosiy", nav_obida: "Obidalar", hero_title: "O‘zbekistonning Boqiylik Timsollari", hero_desc: "3000 yillik tarixga ega durdonalar.", btn_start: "Sayohatni boshlash" },
    en: { nav_home: "Home", nav_obida: "Monuments", hero_title: "Eternal Symbols of Uzbekistan", hero_desc: "Discover 3000 years of history.", btn_start: "Start Journey" },
    ru: { nav_home: "Главная", nav_obida: "Памятники", hero_title: "Вечные символы Узбекистана", hero_desc: "История длиной в 3000 лет.", btn_start: "Начать путь" }
};

function changeLang(lang) {
    document.querySelectorAll('[data-key]').forEach(el => {
        const key = el.getAttribute('data-key');
        el.innerText = translations[lang][key];
    });
}
function openBooking(guideName) {
    document.getElementById('bookingModal').style.display = "block";
    document.getElementById('modalTitle').innerText = guideName + " uchun bron qilish";
}

function closeModal() {
    document.getElementById('bookingModal').style.display = "none";
}

// Oynadan tashqarini bossa yopilish
window.onclick = function(event) {
    let modal = document.getElementById('bookingModal');
    if (event.target == modal) { modal.style.display = "none"; }
}