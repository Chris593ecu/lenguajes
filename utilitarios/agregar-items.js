const productos = [
    // abrir el modal del facturador para que funcione

    {
        codigo: '189',
        auxiliar: '',
        nombre: 'Fabricación de un Tablero para Jijapa',
        precio: '77.75',
        info: '',
    },
];

const esperar = (ms) => new Promise((res) => setTimeout(res, ms));

function setInputValue(id, valor) {
    const el = document.getElementById(id);
    if (!el) return;
    el.focus();
    el.value = valor ?? '';
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.dispatchEvent(new Event('blur', { bubbles: true }));
}

function fijarIvaCero() {
    const select = document.getElementById('formaCrear:selecttipoIVA_input');
    const label = document.getElementById('formaCrear:selecttipoIVA_label');
    if (select) {
        select.value = '0';
        select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (label) {
        label.textContent = '0%';
    }
}

async function cargarProductos(lista) {
    for (const item of lista) {
        setInputValue('formaCrear:j_idt29', item.codigo);
        setInputValue('formaCrear:j_idt31', item.auxiliar);
        setInputValue('formaCrear:j_idt33', item.nombre);
        setInputValue('formaCrear:j_idt35', item.precio);
        setInputValue('formaCrear:j_idt37', item.info);
        fijarIvaCero();

        await esperar(400);

        const btnGuardar = document.getElementById(
            'formaCrear:cmbGuardarNuevoProducto'
        );
        if (btnGuardar) btnGuardar.click();

        // testear el timepo del servidor, funcionó bien en 1500
        await esperar(1500);
    }
}

cargarProductos(productos);
