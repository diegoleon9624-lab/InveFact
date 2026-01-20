(() => {
  // ===============================
  // BLINDAJE: SOLO EJECUTAR EN LOGIN
  // ===============================
  const form = document.getElementById("loginForm");

  if (!form) {
    // Este JS se cargó fuera del login, salir limpiamente
    console.warn("login.js cargado fuera de index.html");
    return;
  }

  // ===============================
  // MANEJO DEL LOGIN
  // ===============================
  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // evita que el formulario recargue

    const usuarioInput = document.getElementById("usuario");
    const contrasenaInput = document.getElementById("contrasena");

    if (!usuarioInput || !contrasenaInput) {
      alert("Error en el formulario de login");
      return;
    }

    const usuario = usuarioInput.value.trim();
    const contrasena = contrasenaInput.value.trim();

    if (!usuario || !contrasena) {
      alert("Completa todos los campos");
      return;
    }

    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ usuario, contrasena })
      });

      if (!response.ok) {
        throw new Error("Respuesta inválida del servidor");
      }

      const data = await response.json();

      if (!data.ok) {
        alert(data.error || "Credenciales incorrectas");
        return;
      }

      // 🔐 Guardar sesión
      sessionStorage.setItem("usuario", JSON.stringify(data));

      // 👉 Redirigir sin permitir volver atrás
      window.location.replace("Menu_principal.html");

    } catch (error) {
      console.error("Error en login:", error);
      alert("Error al conectar con el servidor");
    }
  });
})();


