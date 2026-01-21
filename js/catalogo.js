const peliculas = [
    { id: 1, titulo: "Acción", img: "peliculas/Sin título.jpeg" },
    { id: 2, titulo: "Suspenso", img: "peliculas/Pelicula2.jpeg" },
    { id: 3, titulo: "Comedia", img: "peliculas/Pelicula3.jpeg" },
    { id: 4, titulo: "Infantil", img: "peliculas/Pelicula4.jpeg" },
    { id: 5, titulo: "Violencia", img: "peliculas/Pelicula5.jpeg" },
    { id: 6, titulo: "Terror", img: "peliculas/Pelicula6.jpeg" },
    { id: 7, titulo: "Drama", img: "peliculas/Pelicula2.jpeg" },
    { id: 8, titulo: "Aventura", img: "peliculas/Pelicula3.jpeg" },
    { id: 9, titulo: "Sci-Fi", img: "peliculas/Pelicula4.jpeg" },
    { id: 10, titulo: "Documental", img: "peliculas/Pelicula5.jpeg" }
];

const contenedor = document.querySelector(".peliculas");

function renderizarCatalogo() {
    if (!contenedor) return;
    contenedor.innerHTML = "";

    peliculas.forEach(peli => {
        const div = document.createElement("div");
        div.classList.add("pelicula");
        div.innerHTML = `
            <img src="${peli.img}" alt="${peli.titulo}">
            <p>${peli.titulo}</p>
            <button onclick="gestionarFavorito(${peli.id})">⭐ Mi Lista</button>
        `;
        contenedor.appendChild(div);
    });
}

// Función para guardar favoritos en el perfil seleccionado
window.gestionarFavorito = function(idPeli) {
    const userLog = JSON.parse(sessionStorage.getItem("usuarioLogueado"));
    const perfLog = JSON.parse(sessionStorage.getItem("perfilActual"));

    if (!userLog || !perfLog) {
        alert("Error: Debes elegir un perfil primero");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    
    // Buscar usuario y perfil en la base de datos global
    const uIdx = usuarios.findIndex(u => u.email === userLog.email);
    const pIdx = usuarios[uIdx].perfiles.findIndex(p => p.nombre === perfLog.nombre);

    let favs = usuarios[uIdx].perfiles[pIdx].favoritos;

    if (!favs.includes(idPeli)) {
        favs.push(idPeli);
        alert("Agregado a favoritos");
    } else {
        usuarios[uIdx].perfiles[pIdx].favoritos = favs.filter(id => id !== idPeli);
        alert("Eliminado de favoritos");
    }

    // Guardar cambios permanentes
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
};

window.cerrarSesion = function() {
    sessionStorage.clear();
    window.location.href = "index.html";
};

renderizarCatalogo();