// INFORMACIÓN DE LAS SERIES
// Cada serie tiene un identificador, imagen y datos propios.
const series = [
  {
    id: "witcher", titulo: "The Witcher", genero: "Fantasía", anio: 2019,
    temporadas: 3, estado: "En emisión", calificacion: "8.0",
    imagen: "https://image.tmdb.org/t/p/w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
    descripcion: "Geralt de Rivia es un cazador de monstruos que recorre un mundo lleno de magia, conflictos y criaturas peligrosas. Mientras busca su lugar, su destino se conecta con el de una poderosa hechicera y una joven princesa."
  },
  {
    id: "breaking-bad", titulo: "Breaking Bad", genero: "Drama", anio: 2008,
    temporadas: 5, estado: "Finalizada", calificacion: "9.5",
    imagen: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    descripcion: "Walter White, un profesor de química, recibe un diagnóstico que cambia su vida. Para asegurar el futuro de su familia, comienza a fabricar drogas junto con un antiguo alumno y entra en un mundo peligroso."
  },
  {
    id: "dark", titulo: "Dark", genero: "Ciencia ficción", anio: 2017,
    temporadas: 3, estado: "Finalizada", calificacion: "8.7",
    imagen: "https://image.tmdb.org/t/p/w500/5LoHuHWA4H8jElFlZDvsmU2n63b.jpg",
    descripcion: "La desaparición de un niño en un pequeño pueblo alemán revela secretos que conectan a cuatro familias a través de varias generaciones. Misterios, viajes en el tiempo y decisiones difíciles se entrelazan."
  },
  {
    id: "stranger-things", titulo: "Stranger Things", genero: "Ciencia ficción", anio: 2016,
    temporadas: 5, estado: "En emisión", calificacion: "8.7",
    imagen: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    descripcion: "En el pueblo de Hawkins, la desaparición de un niño lleva a sus amigos a descubrir experimentos secretos, fuerzas sobrenaturales y una dimensión aterradora."
  },
  {
    id: "the-last-of-us", titulo: "The Last of Us", genero: "Drama", anio: 2023,
    temporadas: 2, estado: "En emisión", calificacion: "8.6",
    imagen: "imagenes/the-last-of-us.jpg",
    descripcion: "En un mundo devastado por una infección, Joel debe escoltar a Ellie a través de territorios peligrosos. En el camino, ambos construyen una relación que pondrá a prueba su confianza y humanidad."
  },
  {
    id: "lupin", titulo: "Lupin", genero: "Crimen", anio: 2021,
    temporadas: 3, estado: "En emisión", calificacion: "7.5",
    imagen: "imagenes/lupin.jpg",
    descripcion: "Inspirado por las aventuras de Arsène Lupin, Assane Diop utiliza su ingenio y talento para el engaño para investigar una injusticia cometida contra su familia."
  },
  {
    id: "mandalorian", titulo: "The Mandalorian", genero: "Acción", anio: 2019,
    temporadas: 3, estado: "En emisión", calificacion: "8.6",
    imagen: "https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg",
    descripcion: "Un cazarrecompensas solitario viaja por los confines de la galaxia después de la caída del Imperio. Una misión inesperada cambia su camino y lo lleva a proteger a un pequeño ser muy especial."
  },
  {
    id: "sherlock", titulo: "Sherlock", genero: "Crimen", anio: 2010,
    temporadas: 4, estado: "Finalizada", calificacion: "9.1",
    imagen: "imagenes/sherlock.jpg",
    descripcion: "En el Londres actual, Sherlock Holmes utiliza su extraordinaria capacidad de observación para resolver casos complejos junto con el doctor John Watson."
  }
];

// Crea el menú en todas las páginas.
function crearEncabezado() {
  const zona = document.getElementById("encabezado");
  if (!zona) return;
  const pagina = location.pathname.split("/").pop() || "index.html";
  zona.innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark">
      <div class="container">
        <a class="navbar-brand" href="index.html"><span class="brand-mark">TV</span>SERIES.</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuTV" aria-label="Abrir menú"><span class="navbar-toggler-icon"></span></button>
        <div class="collapse navbar-collapse" id="menuTV">
          <ul class="navbar-nav ms-auto align-items-lg-center">
            <li class="nav-item"><a class="nav-link ${pagina === "index.html" ? "active" : ""}" href="index.html">Inicio</a></li>
            <li class="nav-item"><a class="nav-link ${pagina === "catalogo.html" ? "active" : ""}" href="catalogo.html">Catálogo</a></li>
            <li class="nav-item"><a class="nav-link ${pagina === "categorias.html" ? "active" : ""}" href="categorias.html">Categorías</a></li>
          </ul>
          <form class="d-flex ms-lg-3" id="busqueda-menu">
            <input class="form-control nav-search" id="busqueda-menu-texto" type="search" placeholder="⌕ Buscar una serie..." aria-label="Buscar una serie">
          </form>
        </div>
      </div>
    </nav>`;
  document.getElementById("busqueda-menu").addEventListener("submit", e => {
    e.preventDefault();
    const texto = document.getElementById("busqueda-menu-texto").value.trim();
    location.href = "catalogo.html?q=" + encodeURIComponent(texto);
  });
}

function crearPie() {
  const pie = document.getElementById("pie");
  if (pie) pie.innerHTML = "TV SERIES · Catálogo de series · Proyecto académico";
}

// Construye una tarjeta reutilizable para cada serie.
function tarjetaSerie(serie) {
  return `
    <div class="col-6 col-md-4 col-lg-3">
      <article class="series-card" onclick="abrirDetalle('${serie.id}')" tabindex="0" role="link" aria-label="Ver detalles de ${serie.titulo}" onkeydown="if(event.key==='Enter') abrirDetalle('${serie.id}')">
        <div class="poster-wrap">
          <img class="poster" src="${serie.imagen}" alt="Póster de ${serie.titulo}" loading="lazy"
            onerror="this.onerror=null; this.src='https://placehold.co/500x750/14243a/ffffff?text=${encodeURIComponent(serie.titulo)}';">
        </div>
        <div class="card-info">
          <h3>${serie.titulo}</h3>
          <div class="d-flex justify-content-between align-items-center">
            <span class="card-meta">${serie.genero} · ${serie.anio}</span>
            <span class="rating">★ ${serie.calificacion}</span>
          </div>
        </div>
      </article>
    </div>`;
}

function abrirDetalle(id) {
  location.href = "detalle.html?id=" + encodeURIComponent(id);
}

function cargarInicio() {
  const destacados = document.getElementById("series-destacadas");
  if (destacados) destacados.innerHTML = series.slice(0, 4).map(tarjetaSerie).join("");
  const portadas = document.getElementById("portadas-inicio");
  if (portadas) {
    portadas.innerHTML = series.slice(0, 3).map(s =>
      `<img src="${s.imagen}" alt="Póster de ${s.titulo}" onerror="this.style.display='none'">`
    ).join("");
  }
}

function cargarCatalogo() {
  const contenedor = document.getElementById("catalogo-series");
  if (!contenedor) return;
  const buscador = document.getElementById("buscador-catalogo");
  const filtro = document.getElementById("filtro-genero");
  const parametros = new URLSearchParams(location.search);
  buscador.value = parametros.get("q") || "";

  function filtrar() {
    const texto = buscador.value.toLowerCase().trim();
    const genero = filtro.value;
    const resultado = series.filter(s =>
      s.titulo.toLowerCase().includes(texto) &&
      (genero === "Todos" || s.genero === genero)
    );
    contenedor.innerHTML = resultado.map(tarjetaSerie).join("");
    document.getElementById("contador-series").textContent = `${resultado.length} serie(s) encontrada(s)`;
    document.getElementById("sin-resultados").classList.toggle("d-none", resultado.length > 0);
  }
  buscador.addEventListener("input", filtrar);
  filtro.addEventListener("change", filtrar);
  filtrar();
}

function cargarCategorias() {
  const contenedor = document.getElementById("series-categoria");
  if (!contenedor) return;
  const botones = document.querySelectorAll(".category-button");
  function mostrar(genero) {
    botones.forEach(b => b.classList.toggle("active", b.dataset.genero === genero));
    const resultado = genero === "Todos" ? series : series.filter(s => s.genero === genero);
    document.getElementById("titulo-categoria").textContent = genero === "Todos" ? "Todas las series" : genero;
    contenedor.innerHTML = resultado.map(tarjetaSerie).join("");
  }
  botones.forEach(b => b.addEventListener("click", () => mostrar(b.dataset.genero)));
  mostrar("Todos");
}

function cargarDetalle() {
  const contenedor = document.getElementById("detalle-serie");
  if (!contenedor) return;
  const id = new URLSearchParams(location.search).get("id");
  const serie = series.find(s => s.id === id);
  if (!serie) {
    contenedor.innerHTML = `<div><h2>No encontramos esa serie.</h2><a class="btn btn-primary mt-3" href="catalogo.html">Volver al catálogo</a></div>`;
    return;
  }
  document.title = `${serie.titulo} | TV Series`;
  contenedor.innerHTML = `
    <div><img class="detail-poster" src="${serie.imagen}" alt="Póster de ${serie.titulo}"
      onerror="this.onerror=null; this.src='https://placehold.co/500x750/14243a/ffffff?text=${encodeURIComponent(serie.titulo)}';"></div>
    <div>
      <p class="eyebrow">INFORMACIÓN DE LA SERIE</p>
      <h1 class="detail-title">${serie.titulo}</h1>
      <div class="rating mt-3">★ ${serie.calificacion} <span class="muted ms-2">Valoración de ejemplo</span></div>
      <div class="detail-tags">
        <span class="detail-tag">${serie.genero}</span>
        <span class="detail-tag">${serie.anio}</span>
        <span class="detail-tag">${serie.temporadas} temporadas</span>
      </div>
      <p class="detail-description">${serie.descripcion}</p>
      <div class="row">
        <div class="col-6"><p class="detail-label">Género</p><p class="detail-value">${serie.genero}</p></div>
        <div class="col-6"><p class="detail-label">Estado</p><p class="detail-value">${serie.estado}</p></div>
        <div class="col-6"><p class="detail-label">Año de estreno</p><p class="detail-value">${serie.anio}</p></div>
        <div class="col-6"><p class="detail-label">Temporadas</p><p class="detail-value">${serie.temporadas}</p></div>
      </div>
      <a class="btn btn-primary mt-2" href="catalogo.html">Regresar al catálogo →</a>
    </div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  crearEncabezado();
  crearPie();
  cargarInicio();
  cargarCatalogo();
  cargarCategorias();
  cargarDetalle();
});
