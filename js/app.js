let paginaActual = 1;
let totalPaginas = 1;
let nombreActual = "";
let estadoActual = "";

async function cargarPersonajes(pagina, nombre, estado) {
    let url = "https://rickandmortyapi.com/api/character?page=" + pagina;
    if (nombre) url += "&name=" + encodeURIComponent(nombre);
    if (estado) url += "&status=" + encodeURIComponent(estado);

    try {
        let respuesta = await fetch(url);

        if (respuesta.status === 404) {
            mostrarMensaje("No se encontraron personajes.");
            actualizarPaginacion(0, 0);
            return;
        }

        if (respuesta.status === 429) {
            mostrarMensaje("La API recibió demasiadas peticiones. Espera unos segundos y vuelve a intentarlo.");
            return;
        }

        let datos = await respuesta.json();
        totalPaginas = datos.info.pages;
        mostrarPersonajes(datos.results);
        actualizarPaginacion(pagina, totalPaginas);
    } catch (e) {
        mostrarMensaje("Error al conectar con la API. Revisa tu conexión e intenta de nuevo.");
    }
}

function mostrarPersonajes(lista) {
    let contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "";

    let grid = document.createElement("div");
    grid.className = "grid-personajes";

    for (let i = 0; i < lista.length; i++) {
        let p = lista[i];

        let tarjeta = document.createElement("div");
        tarjeta.className = "tarjeta";

        let img = document.createElement("img");
        img.src = p.image;
        img.alt = p.name;

        let info = document.createElement("div");
        info.className = "tarjeta-info";

        let nombre = document.createElement("h3");
        nombre.textContent = p.name;

        let estado = document.createElement("p");
        estado.innerHTML = "<strong>Estado:</strong> " + p.status;

        let especie = document.createElement("p");
        especie.innerHTML = "<strong>Especie:</strong> " + p.species;

        let genero = document.createElement("p");
        genero.innerHTML = "<strong>Género:</strong> " + p.gender;

        let origen = document.createElement("p");
        origen.innerHTML = "<strong>Origen:</strong> " + p.origin.name;

        let enlace = document.createElement("a");
        enlace.href = "html/personaje.html?id=" + p.id;
        enlace.className = "btn-detalle";
        enlace.textContent = "Ver detalle";

        info.appendChild(nombre);
        info.appendChild(estado);
        info.appendChild(especie);
        info.appendChild(genero);
        info.appendChild(origen);
        info.appendChild(enlace);

        tarjeta.appendChild(img);
        tarjeta.appendChild(info);

        grid.appendChild(tarjeta);
    }

    contenedor.appendChild(grid);
}

function mostrarMensaje(texto) {
    let contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = "<p style='text-align:center; padding:40px; color:#888;'>" + texto + "</p>";
}

function actualizarPaginacion(pagina, total) {
    let paginacion = document.getElementById("paginacion");
    paginacion.innerHTML = "";

    if (total === 0) return;

    let btnAnterior = document.createElement("button");
    btnAnterior.textContent = "← Anterior";
    btnAnterior.disabled = pagina <= 1;
    btnAnterior.addEventListener("click", function () {
        paginaActual--;
        cargarPersonajes(paginaActual, nombreActual, estadoActual);
        window.scrollTo(0, 0);
    });

    let info = document.createElement("span");
    info.textContent = "Página " + pagina + " de " + total;

    let btnSiguiente = document.createElement("button");
    btnSiguiente.textContent = "Siguiente →";
    btnSiguiente.disabled = pagina >= total;
    btnSiguiente.addEventListener("click", function () {
        paginaActual++;
        cargarPersonajes(paginaActual, nombreActual, estadoActual);
        window.scrollTo(0, 0);
    });

    paginacion.appendChild(btnAnterior);
    paginacion.appendChild(info);
    paginacion.appendChild(btnSiguiente);
}

function filtrar() {
    nombreActual = document.getElementById("buscarNombre").value.trim();
    estadoActual = document.getElementById("filtroEstado").value;
    paginaActual = 1;
    cargarPersonajes(paginaActual, nombreActual, estadoActual);
}

document.getElementById("btnBuscar").addEventListener("click", filtrar);

document.getElementById("buscarNombre").addEventListener("keyup", function (e) {
    if (e.key === "Enter") filtrar();
});

cargarPersonajes(paginaActual, "", "");
