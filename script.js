const botonModo = document.getElementById("modoBtn");
const body = document.body;

botonModo.addEventListener("click", () => {
    body.classList.toggle("dark");
})

//3. Funcion para agregar habilidades
botonAgregar.addEventListener("click", () => {
    const texto = inputHabilidad.value;

    if (texto !== ""){
        const nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = texto;

        lista.appendChild(nuevoElemento);

        inputHabilidad.value = ""
    }
})