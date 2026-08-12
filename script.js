// Бургер-меню
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// Форма записи
const form = document.getElementById('appointmentForm');
const successBlock = document.getElementById('formSuccess');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || name.length < 2) {
        alert('Пожалуйста, введите ваше имя (минимум 2 символа).');
        return;
    }
    if (!phone || phone.length < 5) {
        alert('Пожалуйста, введите номер телефона.');
        return;
    }

    const formData = {
        name: name,
        phone: phone,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value.trim()
    };

    console.log('✅ Заявка в Stomhouse+:', formData);

    form.reset();
    form.style.display = 'none';
    successBlock.classList.remove('hidden');
});

// Маска телефона
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', function() {
    let raw = this.value.replace(/\D/g, '');
    if (raw.length > 11) raw = raw.slice(0, 11);
    let formatted = '';
    if (raw.length > 0) {
        formatted = '+7';
        if (raw.length > 1) {
            formatted += ' (' + raw.slice(1, 4);
        }
        if (raw.length >= 5) {
            formatted += ') ' + raw.slice(4, 7);
        }
        if (raw.length >= 8) {
            formatted += '-' + raw.slice(7, 9);
        }
        if (raw.length >= 10) {
            formatted += '-' + raw.slice(9, 11);
        }
        this.value = formatted;
    }
});