const btn = document.getElementById('btn');
const mensaje = document.getElementById('mensaje');
const corazones = document.getElementById('corazones');

const frases = [
"Te quiero mucho.",
"Eres muy especial para mí.",
"Cada día contigo es un regalo.",
"No puedo dejar de pensar en ti.",
"Me gustas mucho.",
"Quiero estar a tu lado.",
"Eres increíble.",
"Te admiro mucho.",
"Tu sonrisa ilumina mi día.",
"Eres la persona más especial que conozco."
];

let indice = 0;
let clickeado = false;

function crearCorazon() {
const corazon = document.createElement('div');
corazon.innerHTML = '💖';
corazon.style.left = Math.random() * 100 + 'vw';
corazon.style.top = '100vh';
corazon.style.fontSize = (Math.random() * 20 + 10) + 'px';
corazon.style.position = 'absolute';
corazon.style.pointerEvents = 'none';
corazon.style.transition = 'all 4s linear';
corazones.appendChild(corazon);

setTimeout(() => {
corazon.style.transform = 'translateY(-120vh)';
corazon.style.opacity = '0';
}, 50);

setTimeout(() => {
corazon.remove();
}, 4100);
}

setInterval(crearCorazon, 300);

btn.addEventListener('click', () => {
if (!clickeado) {
clickeado = true;
btn.style.display = 'none';
const intervalo = setInterval(() => {
mensaje.textContent = frases[indice];
indice = (indice + 1) % frases.length;
if (indice === 0) {
clearInterval(intervalo);
mensaje.textContent = "Te quiero mucho Lucciana Caterina Jimenez Marchena. ❤️";
}
}, 2000);
}
});
