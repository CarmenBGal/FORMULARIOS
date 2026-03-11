document.querySelector('form').addEventListener('submit', function(e) {
    const nombre = document.getElementById('nombre').value;

    if (nombre === "") {
        e.preventDefault(); // Detiene el envío
        alert("El nombre es obligatorio");
    }
});