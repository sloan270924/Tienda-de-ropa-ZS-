document.addEventListener('DOMContentLoaded', function() {
    const selectTalla = document.getElementById('talla');
    const selectEstampado = document.getElementById('estampado');
    const spanPrecio = document.getElementById('precio');
    const btnComprar = document.getElementById('comprar');

    function calcularPrecio() {
        const precioBase = parseFloat(selectTalla.value.match(/\d+/)[0]);
        const recargoEstampado = parseFloat(selectEstampado.value) * 3 + 2;

        const total = precioBase + recargoEstampado;
        spanPrecio.textContent = `$${total.toFixed(2)}`;
    }

    selectTalla.addEventListener('change', calcularPrecio);
    selectEstampado.addEventListener('change', calcularPrecio);

    btnComprar.addEventListener('click', function() {
        alert(`¡Agregado al carrito! Precio: ${spanPrecio.textContent}`);
    });

    calcularPrecio();
});