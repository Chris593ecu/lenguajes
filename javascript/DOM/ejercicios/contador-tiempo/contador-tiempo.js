//contador de caracteres en tiempo real

const data = document.getElementById('text-input');

const menssage = document.getElementById('char-count');

function changeValue(num) {
    if (num >= 50) {
        menssage.style.color = 'red';
    } else {
        menssage.style.color = '';
    }
    const menssageFinal = `Character Count: ${num}/50`;
    menssage.innerText = menssageFinal;
}

data.addEventListener('input', () => {
    const numb = data.textLength;

    if (numb > 50) {
        data.value = data.value.slice(0, 50);
    }

    changeValue(numb);
});

/*
IA me recomienda:

const data = document.getElementById('text-input');
const menssage = document.getElementById('char-count');
const MAX_CHARS = 50;

function changeValue(num) {
    menssage.style.color = num >= MAX_CHARS ? 'red' : '';
    menssage.textContent = `Character Count: ${num}/${MAX_CHARS}`;
}

data.addEventListener('input', () => {
    if (data.value.length > MAX_CHARS) {
        data.value = data.value.slice(0, MAX_CHARS);
    }

    changeValue(data.value.length);
});

*/
