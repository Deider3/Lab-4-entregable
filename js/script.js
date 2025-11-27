document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let motivo = document.getElementById("motivo").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();
    let resultado = document.getElementById("resultado");

    if (nombre === "" || correo === "" || motivo === "" || mensaje === "") {
        resultado.textContent = "Todos los campos son obligatorios.";
        resultado.style.color = "red";
        return;
    }

    resultado.textContent = "✔ Mensaje enviado correctamente.";
    resultado.style.color = "green";

    document.getElementById("formulario").reset();
});
