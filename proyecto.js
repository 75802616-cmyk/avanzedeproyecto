"use strict";

//=========================================
// Todo el código espera a que el HTML esté
// completamente cargado antes de ejecutarse
//=========================================
document.addEventListener("DOMContentLoaded", () => {

    //=========================================
    // CONTROLADOR DE FOCO GENERAL
    //=========================================
    const moonMain = document.getElementById("moonMain");

    if (moonMain) {
        moonMain.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");

            if (document.body.classList.contains("light-mode")) {
                moonMain.textContent = "☀️ Modo Claro";
                moonMain.title = "Cambiar a Modo Oscuro";
            } else {
                moonMain.textContent = "🌙 Modo Oscuro";
                moonMain.title = "Cambiar a Modo Claro";
            }
        });
    } else {
        console.warn("No se encontró el botón #moonMain");
    }

    //=========================================
    // CONTROLADOR DE FOCO POR TARJETA (SEMANA)
    //=========================================
    const cardMoonButtons = document.querySelectorAll(".card-moon-btn");
    console.log("Botones de luna encontrados en tarjetas:", cardMoonButtons.length);

    cardMoonButtons.forEach((btn) => {
        btn.addEventListener("click", (event) => {
            // Evita que el clic también abra el modal de la tarjeta
            event.stopPropagation();

            const card = btn.closest(".card");
            if (!card) return;

            card.classList.toggle("light-mode");

            if (card.classList.contains("light-mode")) {
                btn.textContent = "☀️";
                btn.title = "Cambiar a Modo Oscuro";
            } else {
                btn.textContent = "🌙";
                btn.title = "Cambiar a Modo Claro";
            }
        });
    });

    //=========================================
    // RESPALDO CUANDO UNA IMAGEN NO CARGA
    //=========================================
    document.querySelectorAll(".image-wrapper img").forEach((img) => {
        img.addEventListener("error", () => {
            img.closest(".image-wrapper").classList.add("no-image");
        });
    });

    const mainImage = document.getElementById("mainImage");
    if (mainImage) {
        mainImage.addEventListener("error", () => {
            mainImage.closest(".hero-image").classList.add("no-image");
        });
    }

    //=========================================
    // MODAL DE VISTA AMPLIADA (misma página)
    //=========================================
    const modalOverlay = document.getElementById("modalOverlay");
    const modalTitle = document.getElementById("modalTitle");
    const modalDescription = document.getElementById("modalDescription");
    const modalImage = document.getElementById("modalImage");
    const modalContent = document.querySelector(".modal-content");
    const modalClose = document.querySelector(".modal-close");
    const cards = document.querySelectorAll(".card");

    console.log("Tarjetas encontradas:", cards.length);
    console.log("Modal overlay encontrado:", !!modalOverlay);

    function openModal(title, description, imageSrc) {
        if (!modalOverlay || !modalTitle || !modalImage) return;
        modalTitle.textContent = title;
        modalDescription.textContent = description || "";
        modalImage.alt = title;

        // Quita el estado de "sin imagen" antes de intentar cargar la nueva
        if (modalContent) modalContent.classList.remove("no-image");
        modalImage.src = imageSrc;

        modalOverlay.classList.add("active");
    }

    if (modalImage) {
        modalImage.addEventListener("error", () => {
            if (modalContent) modalContent.classList.add("no-image");
        });
    }

    function closeModal() {
        if (!modalOverlay) return;
        modalOverlay.classList.remove("active");
    }

    cards.forEach((card) => {
        card.addEventListener("click", (event) => {
            // Si el clic vino del botón de luna, no abrir el modal
            if (event.target.closest(".card-moon-btn")) return;

            const h3 = card.querySelector("h3");
            const img = card.querySelector(".image-wrapper img");
            if (!h3 || !img) return;

            const description = card.dataset.description || "";
            openModal(h3.textContent, description, img.src);
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener("click", (event) => {
            if (event.target === modalOverlay) {
                closeModal();
            }
        });
    }

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

});