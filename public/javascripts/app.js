// HU3: filtrar las camisetas del estilo por color
const filtroColor = document.querySelector("#filtro-color");

filtroColor?.addEventListener("change", () => {
    const color = filtroColor.value;
    document.querySelectorAll(".tarjeta").forEach(tarjeta => {
        const visible = !color || (tarjeta.dataset.color === color);
        if (!visible) {
            tarjeta.classList.add("oculto");
        } else {
            tarjeta.classList.remove("oculto");
        }
    });
});


// HU6: cambiar la imagen principal al pulsar una miniatura
const imagenPrincipal = document.querySelector("#imagen-principal");

document.querySelectorAll(".miniatura").forEach(miniatura => {
    miniatura.addEventListener("click", () => {
        imagenPrincipal.src = miniatura.src;
    });
});