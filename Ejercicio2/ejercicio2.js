document.getElementById('form2').addEventListener('submit', function(e) {
    e.preventDefault(); // se detiene el envío para ver los colores

    const nombre = document.getElementById('nombre2').value;
    const password = document.getElementById('password').value; 
    const formulario = document.getElementById('form2');

    if (nombre !== "" && password.length >= 8) { //valida que la contraseña tenga 8 caracteres
        formulario.style.backgroundColor = "green";
    } else {
        formulario.style.backgroundColor = "red";
    }
});