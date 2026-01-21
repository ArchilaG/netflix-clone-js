const contenedor = document.getElementById("card-usuarios");
// Traemos al usuario que inició sesión
const usuarioLogueado = JSON.parse(sessionStorage.getItem("usuarioLogueado"));

if (!usuarioLogueado) {
    window.location.href = "index.html"; // Si no hay nadie, fuera
}

// Dibujamos los perfiles que creamos en el registro
usuarioLogueado.perfiles.forEach(perfil => {
    const divPerfil = document.createElement("div");
    divPerfil.style.cursor = "pointer";
    divPerfil.innerHTML = `
        <img src="imagenes/usuario.png" width="100">
        <p style="color:white; text-align:center;">${perfil.nombre}</p>
    `;

    divPerfil.addEventListener("click", () => {
        // Guardamos qué perfil se usará en esta sesión
        sessionStorage.setItem("perfilActual", JSON.stringify(perfil));
        window.location.href = "catalogo.html";
    });

    contenedor.appendChild(divPerfil);
});