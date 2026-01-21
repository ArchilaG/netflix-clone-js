const btnIniciar = document.getElementById("btn-iniciar");

btnIniciar.addEventListener("click", function (e) {
    e.preventDefault();

    const emailInput = document.getElementById("gmail").value;
    const passInput = document.getElementById("pasword").value;

    // Obtener la matriz de usuarios de localStorage
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    // Validar credenciales
    const usuarioValidado = usuarios.find(u => u.email === emailInput && u.password === passInput);

    if (usuarioValidado) {
        // Requisito: Estado de la sesión de la tienda (sessionStorage es ideal aquí)
        sessionStorage.setItem("usuarioLogueado", JSON.stringify(usuarioValidado));
        
        // Redirección a perfiles
        window.location.href = "usuarios.html";
    } else {
        // Sobre el fracaso: Mostrar mensaje de error
        alert("Credenciales incorrectas. Inténtalo de nuevo.");
    }
});
const btnSee = document.getElementById("btn-see");
const inputPass = document.getElementById("pasword");

btnSee.addEventListener("click", () => {
    // Si es password lo pasa a text, y viceversa
    if (inputPass.type === "password") {
        inputPass.type = "text";
        btnSee.textContent = "🔒";
    } else {
        inputPass.type = "password";
        btnSee.textContent = "👁️";
    }
});