//=========================================
// CONTROLADOR DE FOCO GENERAL
//=========================================

"use strict";

const moonMain = document.getElementById("moonMain");

if (moonMain) {
    moonMain.addEventListener("click", () => {
        // Añade o remueve la clase light-mode al elemento body
        document.body.classList.toggle("light-mode");
        
        // Cambia el texto e icono según el estado del fondo
        if (document.body.classList.contains("light-mode")) {
            moonMain.textContent = "☀️ Modo Claro";
            moonMain.title = "Cambiar a Modo Oscuro";
        } else {
            moonMain.textContent = "🌙 Modo Oscuro";
            moonMain.title = "Cambiar a Modo Claro";
        }
    });
}