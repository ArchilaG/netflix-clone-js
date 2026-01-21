const validacionDatos = document.getElementById("validacionRegistro");
const advertencia = document.getElementById("advertencia");

validacionDatos.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("emailRegistro").value;
    const pass1 = document.getElementById("passwordPrimera").value;
    const pass2 = document.getElementById("passwordSegunda").value;

    // Validación de reglas
    if (pass1 !== pass2) {
        advertencia.innerHTML = "Las contraseñas no coinciden";
        return;
    }

    if (email === "" || pass1 === "") {
        alert("Todos los campos son requeridos");
        return;
    }

    // Modelo de datos solicitado: Matriz de usuarios
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    advertencia.innerHTML = `
    <div class="mensaje-exito">
        <p><br>Usuario registrado correctamente.</p>
    </div>
`;

document.getElementById("validacionRegistro").reset();
    // Crear objeto de usuario con la estructura requerida
    const nuevoUsuario = {
        id: Date.now(),
        email: email,
        password: pass1,
        // Al menos un perfil por defecto como pide el objetivo
        perfiles: [
            { id: 1, nombre: "Principal", favoritos: [] },
            { id: 2, nombre: "Niños", favoritos: [] }
        ]
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Usuario registrado con éxito");
    window.location.href = "index.html";
});
