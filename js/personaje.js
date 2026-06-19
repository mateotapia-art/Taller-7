let params = new URLSearchParams(window.location.search);
let id = params.get("id");

async function cargarPersonaje() {
    let respuesta = await fetch("https://rickandmortyapi.com/api/character/" + id);
    let personaje = await respuesta.json();

    let detalle = document.getElementById("detalle");

    let seccionInfo = document.createElement("div");
    seccionInfo.className = "info-personaje";

    let img = document.createElement("img");
    img.src = personaje.image;
    img.alt = personaje.name;

    let datos = document.createElement("div");
    datos.className = "datos-personaje";

    let nombre = document.createElement("h2");
    nombre.textContent = personaje.name;

    let gridDatos = document.createElement("div");
    gridDatos.className = "grid-datos";

    let campos = [
        { label: "Estado", valor: personaje.status },
        { label: "Especie", valor: personaje.species },
        { label: "Género", valor: personaje.gender },
        { label: "Origen", valor: personaje.origin.name },
        { label: "Ubicación actual", valor: personaje.location.name },
        { label: "Cantidad de episodios", valor: personaje.episode.length }
    ];

    for (let i = 0; i < campos.length; i++) {
        let item = document.createElement("div");
        item.className = "dato-item";

        let span = document.createElement("span");
        span.textContent = campos[i].label;

        let strong = document.createElement("strong");
        strong.textContent = campos[i].valor;

        item.appendChild(span);
        item.appendChild(strong);

        gridDatos.appendChild(item);
    }

    datos.appendChild(nombre);
    datos.appendChild(gridDatos);

    seccionInfo.appendChild(img);
    seccionInfo.appendChild(datos);

    detalle.appendChild(seccionInfo);

    let seccionEpisodios = document.createElement("div");
    seccionEpisodios.className = "seccion-episodios";

    let tituloEp = document.createElement("h3");
    tituloEp.textContent = "Episodios donde aparece";
    seccionEpisodios.appendChild(tituloEp);

    let gridEp = document.createElement("div");
    gridEp.className = "grid-episodios";

    for (let i = 0; i < personaje.episode.length; i++) {
        let epResp = await fetch(personaje.episode[i]);
        let ep = await epResp.json();

        let card = document.createElement("div");
        card.className = "episodio-card";

        let nombreEp = document.createElement("h4");
        nombreEp.textContent = ep.name;

        let codigo = document.createElement("p");
        codigo.innerHTML = "<strong>Código:</strong> " + ep.episode;

        let fecha = document.createElement("p");
        fecha.innerHTML = "<strong>Fecha:</strong> " + ep.air_date;

        card.appendChild(nombreEp);
        card.appendChild(codigo);
        card.appendChild(fecha);

        gridEp.appendChild(card);
    }

    seccionEpisodios.appendChild(gridEp);
    detalle.appendChild(seccionEpisodios);
}

cargarPersonaje();
