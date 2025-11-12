// Seleccionamos todos los botones de like
let botonesLike = document.querySelectorAll(".like-btn");

botonesLike.forEach((boton) => {
  boton.addEventListener("click", () => {
    // Buscar el elemento <span> del contador más cercano
    let contador = boton.parentElement.querySelector(".like-count");

    // Convertir el texto a número y sumar 1
    let cantidad = parseInt(contador.textContent);
    cantidad++;

    // Actualizar el texto del contador
    contador.textContent = cantidad;
  });
});

