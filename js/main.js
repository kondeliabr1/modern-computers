'use strict';

/* Мобільне меню */
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.menu');

function toggleMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  toggleMenu(!menu.classList.contains('is-open'));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('is-open')) {
    toggleMenu(false);
    menuButton.focus();
  }
});

/* Слайдер на головній сторінці */
const slider = document.querySelector('.slider');

if (slider) {
  const slides = [...slider.querySelectorAll('.slide')];
  const status = slider.querySelector('.slider-status');
  let current = 0;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
    status.textContent = `${current + 1} з ${slides.length}`;
  };

  slider.querySelector('[data-slide="prev"]').addEventListener('click', () => showSlide(current - 1));
  slider.querySelector('[data-slide="next"]').addEventListener('click', () => showSlide(current + 1));
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showSlide(current - 1);
    if (event.key === 'ArrowRight') showSlide(current + 1);
  });
}

/* Модальні вікна: кнопка data-modal відкриває <dialog> з таким id */
document.querySelectorAll('[data-modal]').forEach((button) => {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.modal).showModal();
  });
});

document.querySelectorAll('.modal').forEach((modal) => {
  modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
});

/* Форма з валідацією */
const form = document.querySelector('.form');

if (form) {
  const rules = {
    name: (value) => (value.length >= 2 ? '' : 'Вкажіть ім’я, щонайменше 2 символи.'),
    email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
      ? '' : 'Вкажіть адресу у форматі name@example.com.'),
    phone: (value) => (value === '' || /^\+380\d{9}$/.test(value)
      ? '' : 'Номер має бути у форматі +380XXXXXXXXX.'),
    type: (value) => (value ? '' : 'Оберіть тип комп’ютера.'),
    message: (value) => (value.length >= 10 ? '' : 'Опишіть запитання, щонайменше 10 символів.'),
  };

  const validateField = (name) => {
    const field = form.elements[name];
    const message = rules[name](field.value.trim());
    field.setAttribute('aria-invalid', String(Boolean(message)));
    document.getElementById(`${name}-error`).textContent = message;
    return !message;
  };

  Object.keys(rules).forEach((name) => {
    form.elements[name].addEventListener('blur', () => validateField(name));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = Object.keys(rules).filter((name) => !validateField(name));
    if (invalid.length > 0) {
      form.elements[invalid[0]].focus();
      return;
    }
    document.getElementById('form-success').showModal();
    form.reset();
    Object.keys(rules).forEach((name) => form.elements[name].removeAttribute('aria-invalid'));
  });
}
