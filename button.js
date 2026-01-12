// const box = document.querySelector('#box');

// document.body.style.display = 'flex';
// document.body.style.justifyContent = 'center';
// document.body.style.alignItems = 'center';
// document.body.style.height = '100vh';

// const btn = document.querySelector('.btn-primary');

// btn.addEventListener('click', () => {
//   console.log('Boton apretado'),
//     (btn.textContent = 'Pressed'),
//     (btn.style.backgroundColor = 'green');
// });

// let a = 10,
//   b = 20,
//   c = 'Hola',
//   d = 'Axel';

// const saludo = c + d;

// const heading = document.createElement('h1');
// heading.textContent = 'desde JavaScript';

// document.body.appendChild(heading);

const panels = document.querySelectorAll('.panel');
let currentZ = 1;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-active');
        entry.target.style.zIndex = currentZ++;
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.6,
  }
);

panels.forEach((panel) => observer.observe(panel));
