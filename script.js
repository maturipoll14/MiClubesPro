  
// ======================================
// MI CLUBES PRO
// ======================================

// ATRIBUTOS POR POSICIÓN
const atributosPorPosicion = {
    "Arquero": ["REF", "EST", "SAQ", "VEL", "POS"],
    "Defensor": ["DEF", "FIS", "VEL", "PAS", "REG"],
    "Mediocampista": ["PAS", "REG", "DEF", "VEL", "TIR"],
    "Delantero": ["TIR", "VEL", "REG", "FIS", "PAS"]
};

// ARQUETIPOS POR POSICIÓN
const arquetiposPorPosicion = {
    "Arquero": ["Paragoles", "Portero líbero"],
    "Defensor": ["Precursor", "Jefe", "Acechador"],
    "Mediocampista": ["Disruptor", "Reciclador", "Maestro", "Creador"],
    "Delantero": ["Chispa", "Mago", "Rematador", "Objetivo"]
};

// ESTADÍSTICAS POR ARQUETIPO
const estadisticasPorArquetipo = {
    "Paragoles": [
        "Atajadas", "Goles recibidos", "Despejes", "Penales atajados"
    ],
    "Portero líbero": [
         "Salidas exitosas", "Atajadas", "Pases largos completados", "Goles recibidos"
    ],
    "Precursor": [
        "Entradas exitosas", "Intercepciones", "Duelos ganados", "Despejes"
    ],
    "Jefe": [
        "Despejes", "Bloqueos", "Duelos aéreos ganados", "Intercepciones"
    ],
    "Acechador": [
        "Recuperaciones", "Entradas exitosas", "Intercepciones", "Duelos ganados"
    ],
    "Disruptor": [
        "Recuperaciones", "Entradas exitosas", "Intercepciones", "Duelos ganados"
    ],
    "Reciclador": [
        "Pases completados", "Recuperaciones", "Pases clave", "Asistencias"
    ],
    "Maestro": [
        "Pases completados", "Pases clave", "Asistencias", "Ocasiones creadas"
    ],
    "Creador": [
        "Asistencias", "Pases clave", "Ocasiones creadas", "Regates exitosos"
    ],
    "Chispa": [
        "Regates exitosos", "Goles", "Asistencias", "Tiros al arco"
    ],
    "Mago": [
        "Regates exitosos", "Pases clave", "Asistencias", "Ocasiones creadas"
    ],
    "Rematador": [
        "Goles", "Tiros al arco", "Goles de cabeza", "Ocasiones creadas"
    ],
    "Objetivo": [
        "Goles", "Duelos ganados", "Goles de cabeza", "Tiros al arco"
    ]
};

// ABREVIATURAS
const abreviaturas = {
    "Arquero": "ARQ",
    "Defensor": "DEF",
    "Mediocampista": "MED",
    "Delantero": "DEL"
};

// CLAVES DE LOCALSTORAGE
const CLAVE_PARTIDOS = "partidosJugador";
const CLAVE_EQUIPOS = "equiposJugador";

let partidoEditandoId = null;

// ======================================
// CAMBIAR SECCIONES
// ======================================

function mostrarSeccion(nombre) {
    document.querySelectorAll(".seccion").forEach(seccion => {
        seccion.classList.remove("activa");
    });

    const seccionActiva = document.getElementById(nombre);

    if (seccionActiva) {
        seccionActiva.classList.add("activa");
    }

    if (nombre === "rendimiento") {
        actualizarArquetiposPartido();
    }

    if (nombre === "estadisticas") {
        actualizarLogrosPersonales();
    }
}

// ======================================
// MOSTRAR ARQUETIPOS DEL PERFIL
// ======================================

function mostrarArquetipos(posicion, arquetipoGuardado = "") {
    const selector = document.getElementById("arquetipoInput");
    if (!selector) return;

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const guardado = arquetipoGuardado ||
        perfil.arquetipos?.[posicion] || "";

    selector.innerHTML =
        '<option value="">Seleccioná un arquetipo</option>';

    (arquetiposPorPosicion[posicion] || []).forEach(arquetipo => {
        const opcion = document.createElement("option");
        opcion.value = arquetipo;
        opcion.textContent = arquetipo;
        selector.appendChild(opcion);
    });

    selector.value = guardado;
}

// ======================================
// MOSTRAR ATRIBUTOS
// ======================================

function mostrarAtributos(posicion) {
    const contenedor = document.getElementById("atributosInput");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    (atributosPorPosicion[posicion] || []).forEach((atributo, indice) => {
        contenedor.innerHTML += `
            <label for="atributo${indice}">${atributo}</label>
            <input
                type="number"
                min="1"
                max="99"
                id="atributo${indice}"
                placeholder="Valor de ${atributo}"
            >
        `;
    });
}

// ======================================
// GUARDAR PERFIL
// ======================================

function guardarPerfil() {
    const nombre = document.getElementById("nombreInput").value.trim();
    const numero = document.getElementById("numeroInput").value;
    const posicion = document.getElementById("posicionInput").value;
    const arquetipo = document.getElementById("arquetipoInput").value;

    if (!nombre) {
        alert("Ingresá el nombre de tu jugador.");
        return;
    }

    if (!posicion || !arquetipo) {
        alert("Seleccioná una posición y un arquetipo.");
        return;
    }

    const perfilAnterior = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const perfil = {
        ...perfilAnterior,
        nombre,
        numero,
        posicion,
        arquetipos: {
            ...(perfilAnterior.arquetipos || {}),
            [posicion]: arquetipo
        }
    };

    localStorage.setItem("perfilJugador", JSON.stringify(perfil));

    actualizarPerfil(perfil);
    actualizarResumenInicio();
    actualizarEstadoForma(obtenerPartidosDelArquetipo());
    actualizarRecordsPersonales();
    actualizarMejorPartido();
    actualizarRendimientoHistorico();
    actualizarRachasHistoricas();
    actualizarLogrosPersonales();

const equipoAbierto = localStorage.getItem("equipoAbierto");

if (equipoAbierto) {
    actualizarRendimientoEquipo(equipoAbierto);
}

    alert("¡Perfil guardado correctamente!");
}

// ======================================
// ACTUALIZAR PERFIL
// ======================================

function actualizarPerfil(perfil) {
    document.getElementById("nombrePerfil").textContent =
        perfil.nombre || "--";

    document.getElementById("nombreCarta").textContent =
        perfil.nombre || "--";

    document.getElementById("numeroPerfil").textContent =
        perfil.numero || "--";

    document.getElementById("posicionPerfil").textContent =
        perfil.posicion || "--";

    const arquetipoActual =
        perfil.arquetipos?.[perfil.posicion] || "";

    document.getElementById("arquetipoPerfil").textContent =
        arquetipoActual || "--";

    document.getElementById("nombreInput").value =
        perfil.nombre || "";

    document.getElementById("numeroInput").value =
        perfil.numero || "";

    document.getElementById("posicionInput").value =
        perfil.posicion || "";

    mostrarArquetipos(perfil.posicion, arquetipoActual);
    mostrarAtributos(perfil.posicion);

    document.getElementById("posicionCarta").textContent =
        abreviaturas[perfil.posicion] || "--";

    let cartaActual =
        perfil.cartas?.[perfil.posicion]?.[arquetipoActual];

    // Compatibilidad con cartas anteriores
    if (
        !cartaActual &&
        perfil.cartas?.[perfil.posicion]?.media !== undefined
    ) {
        cartaActual = perfil.cartas[perfil.posicion];
    }

    if (cartaActual) {
        actualizarCarta(cartaActual);
    } else {
        document.querySelector(".carta-jugador > h2").textContent = "--";

        const atributos = atributosPorPosicion[perfil.posicion] || [];

        for (let i = 0; i < 5; i++) {
            document.getElementById("stat" + (i + 1)).textContent =
                (atributos[i] || "--") + " --";

            const campo = document.getElementById("atributo" + i);
            if (campo) campo.value = "";
        }

        document.getElementById("mediaInput").value = "";
    }

    mostrarFoto(perfil.foto);
}

// ======================================
// EDITAR CARTA
// ======================================

function mostrarEditorCarta() {
    const editor = document.getElementById("editorCarta");

    if (editor.style.display === "none") {
        editor.style.display = "block";
    } else {
        editor.style.display = "none";
    }
}

// ======================================
// GUARDAR CARTA
// ======================================

function guardarCarta() {
    const media = Number(
        document.getElementById("mediaInput").value
    );

    if (!media || media < 1 || media > 99) {
        alert("Ingresá una media entre 1 y 99.");
        return;
    }

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    if (!perfil.posicion) {
        alert("Primero configurá tu perfil y posición.");
        return;
    }

    const arquetipo = perfil.arquetipos?.[perfil.posicion];

    if (!arquetipo) {
        alert("Primero seleccioná un arquetipo.");
        return;
    }

    const atributos = [];

    for (let i = 0; i < 5; i++) {
        const campo = document.getElementById("atributo" + i);

        if (!campo) {
            alert("No se encontraron los campos de atributos.");
            return;
        }

        const valor = Number(campo.value);

        if (!valor || valor < 1 || valor > 99) {
            alert("Completá todos los atributos entre 1 y 99.");
            return;
        }

        atributos.push(valor);
    }

    if (!perfil.cartas) perfil.cartas = {};

    const cartasPosicion = perfil.cartas[perfil.posicion];

    if (cartasPosicion?.media !== undefined) {
        perfil.cartas[perfil.posicion] = {
            [cartasPosicion.arquetipo || arquetipo]: cartasPosicion
        };
    }

    if (!perfil.cartas[perfil.posicion]) {
        perfil.cartas[perfil.posicion] = {};
    }

    perfil.cartas[perfil.posicion][arquetipo] = {
        media,
        posicion: perfil.posicion,
        arquetipo,
        atributos
    };

    localStorage.setItem("perfilJugador", JSON.stringify(perfil));

    actualizarCarta(perfil.cartas[perfil.posicion][arquetipo]);

    alert("¡Carta guardada correctamente!");
}

// ======================================
// ACTUALIZAR CARTA VISUAL
// ======================================

function actualizarCarta(carta) {
    if (!carta) return;

    document.querySelector(".carta-jugador > h2").textContent =
        carta.media;

    carta.atributos.forEach((valor, indice) => {
        const nombre =
            atributosPorPosicion[carta.posicion]?.[indice] || "--";

        document.getElementById("stat" + (indice + 1)).textContent =
            nombre + " " + valor;

        const campo = document.getElementById("atributo" + indice);

        if (campo) campo.value = valor;
    });

    document.getElementById("mediaInput").value = carta.media;
}

// ======================================
// MOSTRAR FOTO
// ======================================

function mostrarFoto(foto) {
    const imagen = document.getElementById("fotoPerfil");
    const icono = document.getElementById("avatarDefault");

    if (!imagen || !icono) return;

    if (foto) {
        imagen.src = foto;
        imagen.style.display = "block";
        icono.style.display = "none";
    } else {
        imagen.style.display = "none";
        icono.style.display = "block";
    }
}

// ======================================
// ELEGIR FOTO
// ======================================

const fotoInput = document.getElementById("fotoInput");

if (fotoInput) {
    fotoInput.addEventListener("change", function() {
        const archivo = this.files[0];
        if (!archivo) return;

        if (!archivo.type.startsWith("image/")) {
            alert("Elegí un archivo de imagen.");
            return;
        }

        const lector = new FileReader();

        lector.onload = function(evento) {
            const perfil = JSON.parse(
                localStorage.getItem("perfilJugador") || "{}"
            );

            perfil.foto = evento.target.result;

            try {
                localStorage.setItem(
                    "perfilJugador",
                    JSON.stringify(perfil)
                );

                mostrarFoto(perfil.foto);
                alert("¡Foto de perfil guardada!");
            } catch (error) {
                alert("La imagen es demasiado grande. Probá con otra más pequeña.");
            }
        };

        lector.readAsDataURL(archivo);
    });
}

// ======================================
// LEER PARTIDOS
// ======================================

function obtenerPartidos() {
    return JSON.parse(
        localStorage.getItem(CLAVE_PARTIDOS) || "[]"
    );
}

// ======================================
// ACTUALIZAR ARQUETIPOS DEL PARTIDO
// ======================================

function actualizarArquetiposPartido() {
    const posicion = document.getElementById("posicionPartido");
    const selector = document.getElementById("arquetipoPartido");

    if (!posicion || !selector) return;

    const posicionElegida = posicion.value;

    selector.innerHTML =
        '<option value="">Seleccioná un arquetipo</option>';

    (arquetiposPorPosicion[posicionElegida] || []).forEach(arquetipo => {
        const opcion = document.createElement("option");
        opcion.value = arquetipo;
        opcion.textContent = arquetipo;
        selector.appendChild(opcion);
    });

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const arquetipoPerfil = perfil.arquetipos?.[posicionElegida];

    if (
        arquetipoPerfil &&
        (arquetiposPorPosicion[posicionElegida] || []).includes(arquetipoPerfil)
    ) {
        selector.value = arquetipoPerfil;
    }

    mostrarEstadisticasPartido();
}

// ======================================
// MOSTRAR ESTADÍSTICAS DEL ARQUETIPO
// ======================================

function mostrarEstadisticasPartido() {
    const selector = document.getElementById("arquetipoPartido");
    const contenedor = document.getElementById("estadisticasPartido");

    if (!selector || !contenedor) return;

    const arquetipo = selector.value;
    contenedor.innerHTML = "";

    const estadisticas = estadisticasPorArquetipo[arquetipo] || [];

    if (!arquetipo) {
        contenedor.innerHTML =
            "<p>Seleccioná un arquetipo para ver sus estadísticas.</p>";
        return;
    }

    const titulo = document.createElement("h3");
    titulo.textContent = "Estadísticas de " + arquetipo;
    contenedor.appendChild(titulo);

    estadisticas.forEach((estadistica, indice) => {
        const id = "estadisticaPartido" + indice;

        const etiqueta = document.createElement("label");
        etiqueta.htmlFor = id;
        etiqueta.textContent = estadistica;

        const campo = document.createElement("input");
        campo.type = "number";
        campo.id = id;
        campo.min = "0";
        campo.step = "1";
        campo.value = "0";
        campo.dataset.nombre = estadistica;

        contenedor.appendChild(etiqueta);
        contenedor.appendChild(campo);
    });
}

// ======================================
// GUARDAR PARTIDO
// ======================================

function guardarPartido() {
    const fecha = document.getElementById("fechaPartido").value;
    const rival = document.getElementById("rivalPartido").value.trim();
    const equipo = document.getElementById("equipoPartido").value.trim();
    const posicion = document.getElementById("posicionPartido").value;
    const arquetipo = document.getElementById("arquetipoPartido").value;
    const resultado = document.getElementById("resultadoPartido").value;
    const calificacion = Number(
        document.getElementById("calificacionPartido").value
    );

    if (!fecha || !rival || !equipo || !arquetipo || !resultado) {
        alert("Completá la fecha, rival, equipo, arquetipo y resultado.");
        return;
    }

    if (!calificacion || calificacion < 1 || calificacion > 10) {
        alert("Ingresá una calificación entre 1 y 10.");
        return;
    }

    const estadisticas = {};
    const campos = document.querySelectorAll(
        "#estadisticasPartido input"
    );

    for (const campo of campos) {
        const valor = Number(campo.value);

        if (!Number.isInteger(valor) || valor < 0) {
            alert("Las estadísticas deben ser números enteros iguales o mayores a cero.");
            return;
        }

        estadisticas[campo.dataset.nombre] = valor;
    }

    const partido = {
        id: partidoEditandoId ?? Date.now(),
        fecha,
        rival,
        equipo,
        posicion,
        arquetipo,
        resultado,
        calificacion,
        estadisticas
    };

    const partidos = obtenerPartidos();

    if (partidoEditandoId !== null) {
        const indice = partidos.findIndex(
            p => p.id === partidoEditandoId
        );

        if (indice !== -1) {
            partidos[indice] = partido;
        }
    } else {
        partidos.push(partido);
    }

    try {
        localStorage.setItem(
            CLAVE_PARTIDOS,
            JSON.stringify(partidos)
        );
    } catch (error) {
        alert("No se pudo guardar el partido.");
        return;
    }

    partidoEditandoId = null;

    document.getElementById("fechaPartido").value = "";
    document.getElementById("rivalPartido").value = "";
    document.getElementById("equipoPartido").value = "";
    document.getElementById("resultadoPartido").value = "";
    document.getElementById("calificacionPartido").value = "";

    document.querySelectorAll("#estadisticasPartido input")
        .forEach(campo => campo.value = "0");

    const boton = document.querySelector(
        '#rendimiento button[onclick="guardarPartido()"]'
    );

    if (boton) boton.textContent = "Guardar partido";

    actualizarHistorial();
    actualizarResumenInicio();
    actualizarEstadoForma(obtenerPartidosDelArquetipo());
    actualizarListaEquipos();
    actualizarRecordsPersonales();
    actualizarMejorPartido();
    actualizarRendimientoHistorico();
    actualizarRachasHistoricas();
    actualizarMiActividad();
    actualizarLogrosPersonales();

    alert("¡Partido guardado correctamente!");
}

// ======================================
// MOSTRAR HISTORIAL
// ======================================

function actualizarHistorial() {
    const contenedor = document.getElementById("historialPartidos");
    if (!contenedor) return;

    const partidos = obtenerPartidos()
        .slice()
        .sort((a, b) => b.id - a.id);

    contenedor.innerHTML = "";

    if (partidos.length === 0) {
        contenedor.innerHTML =
            "<p>Todavía no hay partidos registrados.</p>";
        return;
    }

    partidos.forEach(partido => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "partido-registrado";

        const informacion = document.createElement("div");
        informacion.className = "partido-info";

        const rival = document.createElement("h3");
        rival.textContent = "vs. " + partido.rival;

        const equipo = document.createElement("p");
        equipo.textContent =
            "Equipo: " + (partido.equipo || "No especificado");

        const fecha = document.createElement("p");
        fecha.textContent = "Fecha: " + partido.fecha;

        const resultado = document.createElement("p");
        resultado.textContent = "Resultado: " + partido.resultado;

        const posicion = document.createElement("p");
        posicion.textContent =
            partido.posicion + " - " + partido.arquetipo;

        const calificacion = document.createElement("p");
        calificacion.textContent =
            "Calificación: " + partido.calificacion;

        informacion.appendChild(rival);
        informacion.appendChild(equipo);
        informacion.appendChild(fecha);
        informacion.appendChild(resultado);
        informacion.appendChild(posicion);
        informacion.appendChild(calificacion);

        const estadisticas = document.createElement("div");
        estadisticas.className = "partido-estadisticas";

        const tituloStats = document.createElement("h4");
        tituloStats.textContent = "Estadísticas";

        const lista = document.createElement("ul");

        Object.entries(partido.estadisticas || {}).forEach(([nombre, valor]) => {
            const item = document.createElement("li");
            item.textContent = nombre + ": " + valor;
            lista.appendChild(item);
        });

        estadisticas.appendChild(tituloStats);
        estadisticas.appendChild(lista);

        const botonEditar = document.createElement("button");
        botonEditar.textContent = "Editar partido";
        botonEditar.className = "boton-editar";
        botonEditar.onclick = () => editarPartido(partido.id);

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar partido";
        botonEliminar.className = "boton-eliminar";
        botonEliminar.onclick = () => eliminarPartido(partido.id);

        tarjeta.appendChild(informacion);
        tarjeta.appendChild(estadisticas);
        tarjeta.appendChild(botonEditar);
        tarjeta.appendChild(botonEliminar);

        contenedor.appendChild(tarjeta);
    });
}

// ======================================
// ELIMINAR PARTIDO
// ======================================

function eliminarPartido(id) {
    const confirmar = confirm("¿Querés eliminar este partido?");
    if (!confirmar) return;

    const partidos = obtenerPartidos().filter(
        partido => partido.id !== id
    );

    localStorage.setItem(CLAVE_PARTIDOS, JSON.stringify(partidos));

    actualizarHistorial();
    actualizarResumenInicio();
    actualizarEstadoForma(obtenerPartidosDelArquetipo());
    actualizarListaEquipos();

    // Actualizar estadísticas
    actualizarRecordsPersonales();
    actualizarMejorPartido();
    actualizarRendimientoHistorico();
    actualizarRachasHistoricas();
    actualizarLogrosPersonales();

    // Actualizar actividad
    actualizarMiActividad();

    // Actualizar estadísticas del equipo abierto
    const equipoAbierto = localStorage.getItem("equipoAbierto");

    if (equipoAbierto) {
        actualizarRendimientoEquipo(equipoAbierto);
    }
}


// ======================================
// ACTUALIZAR RESUMEN DE INICIO
// ======================================

function actualizarResumenInicio() {
    const todosLosPartidos = obtenerPartidos();

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const posicionActual = perfil.posicion;
    const arquetipoActual =
        perfil.arquetipos?.[posicionActual];

    const partidos = todosLosPartidos.filter(p =>
        p.posicion === posicionActual &&
        p.arquetipo === arquetipoActual
    );

    const victorias = partidos.filter(
        p => p.resultado === "Victoria"
    ).length;

    const empates = partidos.filter(
        p => p.resultado === "Empate"
    ).length;

    const derrotas = partidos.filter(
        p => p.resultado === "Derrota"
    ).length;

    const promedio = partidos.length
        ? partidos.reduce(
            (total, p) => total + Number(p.calificacion), 0
        ) / partidos.length
        : 0;

  const datos = document.querySelectorAll(
        "#inicio .resumen-grid .dato strong"
    );

    if (datos.length >= 6) {
    datos[0].textContent = partidos.length;
    datos[1].textContent = victorias;
    datos[2].textContent = empates;
    datos[3].textContent = derrotas;
    datos[4].textContent = promedio.toFixed(1);

    const equipos = obtenerEquipos();
    datos[5].textContent = equipos.length;
    }

    actualizarUltimosPartidos(partidos);
    actualizarEstadoForma(partidos);
}

// ======================================
// ÚLTIMOS 5 PARTIDOS
// ======================================

function actualizarUltimosPartidos(partidos) {
    const contenedor = document.getElementById("ultimosPartidos");
    if (!contenedor) return;

    const ultimos = partidos
        .slice()
        .sort((a, b) => b.id - a.id)
        .slice(0, 5);

    contenedor.innerHTML = "";

    if (ultimos.length === 0) {
        contenedor.innerHTML =
            "<p>Todavía no hay partidos registrados.</p>";
        return;
    }

  ultimos.forEach(partido => {
        const elemento = document.createElement("p");

        elemento.textContent =
            partido.rival + " | " +
            partido.resultado + " | " +
            partido.calificacion + "/10";

        contenedor.appendChild(elemento);
    });
}

// ======================================
// ESTADO DE FORMA
// ======================================

function actualizarEstadoForma(partidos) {
    const estado = document.getElementById("estadoForma");
    if (!estado) return;

    const ordenados = partidos
        .slice()
        .sort((a, b) => b.id - a.id);

    const recientes = ordenados.slice(0, 5);

    if (recientes.length < 2) {
        estado.textContent = "Sin datos suficientes";
        return;
    }

    const promedioReciente = recientes.reduce(
        (total, p) => total + Number(p.calificacion), 0
    ) / recientes.length;

    const anteriores = ordenados.slice(5, 10);

  if (anteriores.length === 0) {
        estado.textContent = "En seguimiento";
        return;
    }

    const promedioAnterior = anteriores.reduce(
        (total, p) => total + Number(p.calificacion), 0
    ) / anteriores.length;

    if (promedioReciente > promedioAnterior + 0.3) {
        estado.textContent = "Mejorando 📈";
    } else if (promedioReciente < promedioAnterior - 0.3) {
        estado.textContent = "Bajando 📉";
    } else {
        estado.textContent = "Estable ➡️";
    }
}

// ======================================
// EDITAR PARTIDO
// ======================================

function editarPartido(id) {
    const partido = obtenerPartidos().find(
        p => p.id === id
    );

    if (!partido) return;

    partidoEditandoId = id;

    document.getElementById("fechaPartido").value = partido.fecha;
    document.getElementById("rivalPartido").value = partido.rival;
    document.getElementById("equipoPartido").value = partido.equipo || "";
    document.getElementById("posicionPartido").value = partido.posicion;

  actualizarArquetiposPartido();

    document.getElementById("arquetipoPartido").value = partido.arquetipo;

    mostrarEstadisticasPartido();

    document.getElementById("resultadoPartido").value = partido.resultado;
    document.getElementById("calificacionPartido").value = partido.calificacion;

    const campos = document.querySelectorAll(
        "#estadisticasPartido input"
    );

    campos.forEach(campo => {
        const nombre = campo.dataset.nombre;
        campo.value = partido.estadisticas?.[nombre] ?? 0;
    });

    const boton = document.querySelector(
        '#rendimiento button[onclick="guardarPartido()"]'
    );

    if (boton) boton.textContent = "Actualizar partido";

    mostrarSeccion("rendimiento");

    document.getElementById("rendimiento").scrollIntoView({
        behavior: "smooth"
    });
}

// ======================================
// MIS EQUIPOS
// ======================================

function obtenerEquipos() {
    return JSON.parse(
        localStorage.getItem(CLAVE_EQUIPOS) || "[]"
    );
}

// GUARDAR EQUIPO
function guardarEquipo() {
    const nombre = document
        .getElementById("nombreEquipo").value.trim();

    const archivo = document
        .getElementById("escudoEquipo").files[0];

    if (!nombre || !archivo) {
        alert("Ingresá el nombre y seleccioná un escudo.");
        return;
    }

    if (!archivo.type.startsWith("image/")) {
        alert("Seleccioná un archivo de imagen válido.");
        return;
    }

    const lector = new FileReader();

    lector.onload = function() {
        const equipos = obtenerEquipos();

        equipos.push({
            id: Date.now(),
            nombre,
            escudo: lector.result
        });

      try {
            localStorage.setItem(
                CLAVE_EQUIPOS,
                JSON.stringify(equipos)
            );
        } catch (error) {
            alert("No se pudo guardar el equipo. Probá con una imagen más pequeña.");
            return;
        }

        document.getElementById("nombreEquipo").value = "";
        document.getElementById("escudoEquipo").value = "";

        actualizarListaEquipos();
        actualizarResumenInicio();

        alert("¡Equipo agregado correctamente!");
    };

    lector.readAsDataURL(archivo);
}

// ======================================
// MOSTRAR LISTA DE EQUIPOS
// ======================================


function actualizarListaEquipos() {
    const contenedor = document.getElementById("listaEquipos");
    if (!contenedor) return;

    const equipos = obtenerEquipos();

    contenedor.innerHTML = "";

    if (equipos.length === 0) {
        contenedor.innerHTML =
            "<p>Todavía no agregaste equipos.</p>";
        return;
    }

    equipos.forEach(equipo => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "equipo-item";

        const escudo = document.createElement("img");
        escudo.src = equipo.escudo;
        escudo.alt = "Escudo de " + equipo.nombre;

        const nombre = document.createElement("h3");
        nombre.textContent = equipo.nombre;

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "🗑️ Eliminar";

        botonEliminar.onclick = function(event) {
            event.stopPropagation();
            eliminarEquipo(equipo.id);
        };

        tarjeta.style.cursor = "pointer";
        tarjeta.onclick = () => abrirEquipo(equipo.id);

        tarjeta.appendChild(escudo);
        tarjeta.appendChild(nombre);
        tarjeta.appendChild(botonEliminar);

        contenedor.appendChild(tarjeta);
    });
}

function eliminarEquipo(id) {
    const equipos = obtenerEquipos();

    const equipo = equipos.find(e => e.id === id);

    if (!equipo) return;

    if (!confirm("¿Querés eliminar el equipo " + equipo.nombre + "?")) {
        return;
    }

    const equiposActualizados = equipos.filter(e => e.id !== id);

    localStorage.setItem(
        CLAVE_EQUIPOS,
        JSON.stringify(equiposActualizados)
    );

    if (
        localStorage.getItem("equipoAbierto") === equipo.nombre
    ) {
        localStorage.removeItem("equipoAbierto");
    }

    actualizarListaEquipos();
    actualizarResumenInicio();

    alert("¡Equipo eliminado correctamente!");
}

// ======================================
// ABRIR DETALLE DE UN EQUIPO
// ======================================

function abrirEquipo(id) {
    const equipo = obtenerEquipos().find(
        e => e.id === id
    );

    if (!equipo) return;

    const lista = document.getElementById("contenedorListaEquipos");
    const detalle = document.getElementById("detalleEquipo");

    if (!detalle) return;

    if (lista) {
        lista.style.display = "none";
    } else {
        document.getElementById("listaEquipos").parentElement.style.display = "none";
    }

    detalle.style.display = "block";

    const encabezado = document.getElementById("encabezadoEquipo");
    encabezado.innerHTML = "";

    const escudo = document.createElement("img");
    escudo.src = equipo.escudo;
    escudo.alt = "Escudo de " + equipo.nombre;
    escudo.style.width = "100px";
    escudo.style.height = "100px";
    escudo.style.objectFit = "contain";

    const titulo = document.createElement("h2");
    titulo.textContent = equipo.nombre;

    encabezado.appendChild(escudo);
    encabezado.appendChild(titulo);

  localStorage.setItem("equipoAbierto", equipo.nombre);

  actualizarRendimientoEquipo(equipo.nombre);
}

// ======================================
// VOLVER A LA LISTA DE EQUIPOS
// ======================================

function volverAEquipos() {
    const detalle = document.getElementById("detalleEquipo");
    const lista = document.getElementById("contenedorListaEquipos");

    if (detalle) {
        detalle.style.display = "none";
    }

    if (lista) {
        lista.style.display = "block";
    } else {
        const contenedor = document.getElementById("listaEquipos");

        if (contenedor && contenedor.parentElement) {
            contenedor.parentElement.style.display = "block";
        }
    }

    actualizarListaEquipos();
}

// ======================================
// RENDIMIENTO GENERAL DE UN EQUIPO
// ======================================

function actualizarRendimientoEquipo(nombreEquipo) {
    const partidos = obtenerPartidos().filter(
        p => (p.equipo || "").trim().toLowerCase() ===
            nombreEquipo.trim().toLowerCase()
    );

    const contenedor = document.getElementById("estadisticasEquipo");
    const contenedorArquetipos = document.getElementById("arquetiposEquipo");
    const contenedorPartidos = document.getElementById("partidosEquipo");

    if (!contenedor || !contenedorArquetipos || !contenedorPartidos) {
        return;
    }

    contenedor.innerHTML = "";
    contenedorArquetipos.innerHTML = "";
    contenedorPartidos.innerHTML = "";

  const perfil = JSON.parse(
    localStorage.getItem("perfilJugador") || "{}"
);

const posicionActual = perfil.posicion;
const arquetipoActual = perfil.arquetipos?.[posicionActual];

    if (partidos.length === 0) {
        contenedor.innerHTML =
            "<p>Todavía no hay partidos registrados con este equipo.</p>";

        contenedorArquetipos.innerHTML =
            "<p>Cuando registres partidos, aparecerán tus estadísticas.</p>";

        contenedorPartidos.innerHTML =
            "<p>No hay partidos para mostrar.</p>";

        return;
    }

    // RENDIMIENTO GENERAL DEL EQUIPO
    const victorias = partidos.filter(
        p => p.resultado === "Victoria"
    ).length;

    const empates = partidos.filter(
        p => p.resultado === "Empate"
    ).length;

    const derrotas = partidos.filter(
        p => p.resultado === "Derrota"
    ).length;

    const promedio = partidos.reduce(
        (total, p) => total + Number(p.calificacion || 0), 0
    ) / partidos.length;

    const datos = [
        ["Partidos jugados", partidos.length],
        ["Victorias", victorias],
        ["Empates", empates],
        ["Derrotas", derrotas],
        ["Promedio de calificación", promedio.toFixed(1)]
    ];

    datos.forEach(([nombre, valor]) => {
        const elemento = document.createElement("p");
        elemento.textContent = nombre + ": " + valor;
        contenedor.appendChild(elemento);
    });

    // AGRUPAR POR POSICIÓN Y ARQUETIPO
    const grupos = {};

    partidos.forEach(partido => {
        const posicion = partido.posicion || "Sin posición";
        const arquetipo = partido.arquetipo || "Sin arquetipo";

        const clave = posicion + "|||" + arquetipo;

        if (!grupos[clave]) {
            grupos[clave] = {
                posicion,
                arquetipo,
                partidos: []
            };
        }

        grupos[clave].partidos.push(partido);
    });

    // MOSTRAR SOLAMENTE EL ARQUETIPO ACTUAL
const gruposFiltrados = Object.values(grupos).filter(grupo =>
    grupo.posicion === posicionActual &&
    grupo.arquetipo === arquetipoActual
);

if (gruposFiltrados.length === 0) {
    contenedorArquetipos.innerHTML =
        "<p>Todavía no hay partidos registrados con este arquetipo.</p>";
}

gruposFiltrados.forEach(grupo => {

          const lista = grupo.partidos;

        const bloque = document.createElement("div");

        const titulo = document.createElement("h4");
        titulo.textContent =
            "⭐ " + grupo.posicion + " - " + grupo.arquetipo;

              

        // ACUMULAR ESTADÍSTICAS DE ESTE GRUPO
        const acumuladas = {};

        lista.forEach(partido => {
            Object.entries(partido.estadisticas || {}).forEach(
                ([nombre, valor]) => {
                    acumuladas[nombre] =
                        (acumuladas[nombre] || 0) + Number(valor || 0);
                }
            );
        });

        const subtitulo = document.createElement("h5");
        subtitulo.textContent = "📊 Estadísticas acumuladas";
        bloque.appendChild(subtitulo);

        // MOSTRAR SOLAMENTE LAS ESTADÍSTICAS DEL ARQUETIPO
const estadisticasPermitidas =
    estadisticasPorArquetipo[grupo.arquetipo] || [];

estadisticasPermitidas.forEach(nombre => {
    const valor = acumuladas[nombre] || 0;

    const elemento = document.createElement("p");
    elemento.textContent = nombre + ": " + valor;
    bloque.appendChild(elemento);
});

        contenedorArquetipos.appendChild(bloque);
    });

    // HISTORIAL DEL EQUIPO
    partidos
        .slice()
        .sort((a, b) => b.id - a.id)
        .forEach(partido => {
            const bloque = document.createElement("div");

            const rival = document.createElement("h4");
            rival.textContent = "vs. " + partido.rival;

            const fecha = document.createElement("p");
            fecha.textContent = "Fecha: " + partido.fecha;

            const resultado = document.createElement("p");
            resultado.textContent = "Resultado: " + partido.resultado;

            const calificacion = document.createElement("p");
            calificacion.textContent =
                "Calificación: " + partido.calificacion + "/10";

            const posicion = document.createElement("p");
            posicion.textContent =
                partido.posicion + " - " + partido.arquetipo;

            bloque.appendChild(rival);
            bloque.appendChild(fecha);
            bloque.appendChild(resultado);
            bloque.appendChild(calificacion);
            bloque.appendChild(posicion);

            contenedorPartidos.appendChild(bloque);
        });
}


// ======================================
// CARGAR DATOS AL ABRIR LA APP
// ======================================

document.addEventListener("DOMContentLoaded", function() {
    const posicionInput = document.getElementById("posicionInput");

    if (posicionInput) {
        posicionInput.addEventListener("change", function() {
            mostrarArquetipos(this.value);
            mostrarAtributos(this.value);
        });
    }

    const perfilGuardado = localStorage.getItem("perfilJugador");

    if (perfilGuardado) {
        actualizarPerfil(JSON.parse(perfilGuardado));
    } else if (posicionInput) {
        mostrarArquetipos(posicionInput.value);
    }

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const posicionPartido = document.getElementById("posicionPartido");
const arquetipoPartido = document.getElementById("arquetipoPartido");

if (posicionPartido) {
    posicionPartido.value = perfil.posicion || "Arquero";

    actualizarArquetiposPartido();

    posicionPartido.addEventListener("change", function() {
        actualizarArquetiposPartido();
    });
}

if (arquetipoPartido) {
    arquetipoPartido.addEventListener("change", function() {
        mostrarEstadisticasPartido();
    });
}

    actualizarHistorial();
    actualizarResumenInicio();
    actualizarListaEquipos();
    actualizarRecordsPersonales();
    actualizarMejorPartido();
    actualizarRendimientoHistorico();
    actualizarRachasHistoricas();
    actualizarPalmares();
    actualizarMiActividad();
});

// ======================================
// DESPLEGABLES DE ESTADÍSTICAS
// ======================================

function toggleEstadistica(boton) {
    const tarjeta = boton.parentElement;
    const acordeon = tarjeta.parentElement;

    const estabaAbierta = tarjeta.classList.contains("activa");

    // Cerrar todas las tarjetas
    acordeon.querySelectorAll(".estadistica-item").forEach(item => {
        item.classList.remove("activa");
    });

    // Abrir la seleccionada si estaba cerrada
    if (!estabaAbierta) {
        tarjeta.classList.add("activa");
    }
}

// ======================================
// RÉCORDS PERSONALES
// ======================================

function actualizarRecordsPersonales() {
    const contenedor = document.getElementById("recordsPersonales");

    if (!contenedor) return;

    const partidos = obtenerPartidosDelArquetipo();

    if (partidos.length === 0) {
        contenedor.innerHTML = "<p>Todavía no hay partidos registrados.</p>";
        return;
    }

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const arquetipo = perfil.arquetipos?.[perfil.posicion];

    const recordsPorArquetipo = {
        "Paragoles": ["Atajadas", "Penales atajados"],
        "Portero líbero": ["Salidas exitosas", "Pases largos completados"],
        "Precursor": ["Entradas exitosas", "Intercepciones"],
        "Jefe": ["Despejes", "Bloqueos"],
        "Acechador": ["Recuperaciones", "Entradas exitosas"],
        "Disruptor": ["Recuperaciones", "Entradas exitosas"],
        "Reciclador": ["Pases completados", "Asistencias"],
        "Maestro": ["Pases clave", "Ocasiones creadas"],
        "Creador": ["Asistencias", "Regates exitosos"],
        "Chispa": ["Regates exitosos", "Goles"],
        "Mago": ["Regates exitosos", "Ocasiones creadas"],
        "Rematador": ["Goles", "Tiros al arco"],
        "Objetivo": ["Goles", "Goles de cabeza"]
    };

    let html = "";

    // 1. MEJOR CALIFICACIÓN
    const mejorCalificacion = [...partidos].sort(
        (a, b) => Number(b.calificacion) - Number(a.calificacion)
    )[0];

    html += `
        <div class="record-item">
            <span>⭐ Mejor calificación</span>
            <strong>${mejorCalificacion.calificacion}/10</strong>
            <small>vs ${mejorCalificacion.rival} · ${mejorCalificacion.equipo}</small>
        </div>
    `;

    // FUNCIÓN PARA OBTENER EL MEJOR VALOR DE UNA ESTADÍSTICA
    function obtenerMejorEstadistica(nombre) {
        let mejorPartido = null;
        let maximo = -1;

        partidos.forEach(partido => {
            const valor = partido.estadisticas?.[nombre];

            if (valor === undefined || valor === null || valor === "") return;

            const numero = Number(valor);

            if (!Number.isFinite(numero)) return;

            if (numero > maximo) {
                maximo = numero;
                mejorPartido = partido;
            }
        });

        return { maximo, mejorPartido };
    }

    // 2. ESTADÍSTICA DESTACADA
    // 3. MAYOR LOGRO ESTADÍSTICO
    const recordsElegidos = recordsPorArquetipo[arquetipo] || [];

    const etiquetas = [
        { titulo: "🏅 Estadística destacada", icono: "🏅" },
        { titulo: "🏆 Mayor logro estadístico", icono: "🏆" }
    ];

    recordsElegidos.forEach((nombre, indice) => {
        const record = obtenerMejorEstadistica(nombre);
        const etiqueta = etiquetas[indice];

        html += `
            <div class="record-item">
                <span>${etiqueta.titulo} · ${nombre}</span>
                <strong>
                    ${record.mejorPartido ? record.maximo : "Sin datos"}
                </strong>
                ${
                    record.mejorPartido
                        ? `<small>vs ${record.mejorPartido.rival} · ${record.mejorPartido.equipo}</small>`
                        : ""
                }
            </div>
        `;
    });

    // 4. MEJOR RACHA DE VICTORIAS
    const partidosOrdenados = [...partidos].sort(
        (a, b) => a.fecha.localeCompare(b.fecha)
    );

    let rachaActual = 0;
    let mejorRacha = 0;

    partidosOrdenados.forEach(partido => {
        if (partido.resultado.toLowerCase() === "victoria") {
            rachaActual++;
            mejorRacha = Math.max(mejorRacha, rachaActual);
        } else {
            rachaActual = 0;
        }
    });

    html += `
        <div class="record-item">
            <span>🔥 Mejor racha de victorias</span>
            <strong>${mejorRacha} ${mejorRacha === 1 ? "victoria" : "victorias"}</strong>
        </div>
    `;

    // 5. MÁS PARTIDOS EN UNA SESIÓN (MISMO DÍA)
    const partidosPorDia = {};

    partidos.forEach(partido => {
        const fecha = partido.fecha;

        partidosPorDia[fecha] = (partidosPorDia[fecha] || 0) + 1;
    });

    const mejorSesion = Object.entries(partidosPorDia).sort(
        (a, b) => b[1] - a[1]
    )[0];

    const fechaSesion = new Date(
        mejorSesion[0] + "T00:00:00"
    ).toLocaleDateString("es-AR");

    html += `
        <div class="record-item">
            <span>🎮 Más partidos en una sesión</span>
            <strong>${mejorSesion[1]} partidos</strong>
            <small>${fechaSesion}</small>
        </div>
    `;

    contenedor.innerHTML = html;
}

// ======================================
// MI MEJOR PARTIDO
// ======================================

function actualizarMejorPartido() {
    const contenedor = document.getElementById("mejorPartido");

    if (!contenedor) return;

    const partidos = obtenerPartidosDelArquetipo();

    if (partidos.length === 0) {
        contenedor.innerHTML = "<p>Todavía no hay partidos registrados.</p>";
        return;
    }

    const mejor = [...partidos].sort(
        (a, b) => Number(b.calificacion) - Number(a.calificacion)
    )[0];

    let html = `
        <div class="mejor-partido-card">

            <div class="mejor-partido-nota">
                <span>⭐ Mejor calificación</span>
                <strong>${mejor.calificacion}/10</strong>
            </div>

            <h3>${mejor.equipo}</h3>

            <p>⚔️ Rival: ${mejor.rival}</p>
            <p>📅 Fecha: ${mejor.fecha}</p>
            <p>🏆 Resultado: ${mejor.resultado}</p>
            <p>🎮 Posición: ${mejor.posicion || "No registrada"}</p>
            <p>🌟 Arquetipo: ${mejor.arquetipo}</p>

            <h4>📊 Estadísticas del partido</h4>

            <div class="mejor-partido-estadisticas">
    `;

    Object.entries(mejor.estadisticas || {}).forEach(([nombre, valor]) => {
        html += `
            <div>
                <span>${nombre}</span>
                <strong>${valor}</strong>
            </div>
        `;
    });

    html += `
            </div>
        </div>
    `;

    contenedor.innerHTML = html;
}


function actualizarRendimientoHistorico() {
    const contenedor = document.getElementById("rendimientoHistorico");

    if (!contenedor) return;

    const partidos = obtenerPartidosDelArquetipo();

    if (partidos.length === 0) {
        contenedor.innerHTML = "<p>Todavía no hay partidos registrados.</p>";
        return;
    }

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const arquetipo = perfil.arquetipos?.[perfil.posicion];

    const estadisticasPorArquetipo = {
        "Paragoles": ["Atajadas", "Penales atajados"],
        "Portero líbero": ["Salidas exitosas", "Pases largos completados"],
        "Precursor": ["Entradas exitosas", "Intercepciones"],
        "Jefe": ["Despejes", "Bloqueos"],
        "Acechador": ["Recuperaciones", "Entradas exitosas"],
        "Disruptor": ["Recuperaciones", "Entradas exitosas"],
        "Reciclador": ["Pases completados", "Asistencias"],
        "Maestro": ["Pases clave", "Ocasiones creadas"],
        "Creador": ["Asistencias", "Regates exitosos"],
        "Chispa": ["Regates exitosos", "Goles"],
        "Mago": ["Regates exitosos", "Ocasiones creadas"],
        "Rematador": ["Goles", "Tiros al arco"],
        "Objetivo": ["Goles", "Goles de cabeza"]
    };

    const estadisticas = estadisticasPorArquetipo[arquetipo] || [];

    const ordenados = [...partidos].sort(
        (a, b) => a.fecha.localeCompare(b.fecha)
    );

    const meses = {};

    ordenados.forEach(partido => {
        if (!partido.fecha) return;

        const clave = partido.fecha.substring(0, 7);

        if (!meses[clave]) {
            meses[clave] = {
                partidos: 0,
                victorias: 0,
                sumaCalificaciones: 0,
                estadisticas: {}
            };
        }

        const mes = meses[clave];

        mes.partidos++;
        mes.sumaCalificaciones += Number(partido.calificacion) || 0;

        if (partido.resultado === "Victoria") {
            mes.victorias++;
        }

        estadisticas.forEach(nombre => {
            const valor = Number(partido.estadisticas?.[nombre]) || 0;

            mes.estadisticas[nombre] =
                (mes.estadisticas[nombre] || 0) + valor;
        });
    });

    const clavesMeses = Object.keys(meses).sort();

    const nombreMes = clave => {
        const [anio, mes] = clave.split("-");

        return new Date(
            Number(anio),
            Number(mes) - 1
        ).toLocaleDateString("es-AR", {
            month: "long",
            year: "numeric"
        });
    };

    const historial = clavesMeses.map(clave => {
        const datos = meses[clave];

        return {
            clave,
            nombre: nombreMes(clave),
            partidos: datos.partidos,
            victorias: datos.victorias,
            promedio: datos.sumaCalificaciones / datos.partidos,
            estadisticas: datos.estadisticas
        };
    });

    let html = "";

    // 1. EVOLUCIÓN DE CALIFICACIONES
    html += `
        <h3>📈 Evolución de calificaciones</h3>
    `;

    ordenados.forEach(partido => {
        const fecha = new Date(
            partido.fecha + "T00:00:00"
        ).toLocaleDateString("es-AR");

        html += `
            <div class="record-item">
                <span>vs ${partido.rival}</span>
                <strong>${Number(partido.calificacion).toFixed(1)}/10</strong>
                <small>${fecha} · ${partido.equipo}</small>
            </div>
        `;
    });

    // 2. EVOLUCIÓN DE ESTADÍSTICAS
    html += `
        <h3>⚽ Evolución de estadísticas</h3>
    `;

    estadisticas.forEach(nombre => {
        html += `<h4>${nombre}</h4>`;

        historial.forEach(mes => {
            const valor = mes.estadisticas[nombre] || 0;

            html += `
                <div class="record-item">
                    <span>${mes.nombre}</span>
                    <strong>${valor}</strong>
                </div>
            `;
        });
    });

    // 3. RENDIMIENTO MENSUAL
    html += `
        <h3>📅 Rendimiento mensual</h3>
    `;

    historial.forEach(mes => {
        const derrotas = mes.partidos - mes.victorias -
            ordenados.filter(p =>
                p.fecha.startsWith(mes.clave) &&
                p.resultado === "Empate"
            ).length;

        const empates = ordenados.filter(p =>
            p.fecha.startsWith(mes.clave) &&
            p.resultado === "Empate"
        ).length;

        html += `
            <div class="record-item">
                <span>📅 ${mes.nombre}</span>
                <strong>${mes.partidos} partidos</strong>
                <small>
                    🏆 ${mes.victorias} victorias ·
                    🤝 ${empates} empates ·
                    ❌ ${derrotas} derrotas
                </small>
                <small>
                    ⭐ Promedio: ${mes.promedio.toFixed(2)}/10
                </small>
            </div>
        `;
    });

    // 4. COMPARACIÓN ENTRE PERÍODOS
    html += `
        <h3>⚖️ Comparación entre períodos</h3>
    `;

    if (historial.length < 2) {
        html += `
            <p>
                Necesitás registrar partidos en al menos dos meses
                diferentes para comparar períodos.
            </p>
        `;
    } else {
        const anterior = historial[historial.length - 2];
        const actual = historial[historial.length - 1];

        const diferenciaPartidos =
            actual.partidos - anterior.partidos;

        const diferenciaPromedio =
            actual.promedio - anterior.promedio;

        const diferenciaVictorias =
            actual.victorias - anterior.victorias;

        const mostrarDiferencia = valor =>
            (valor > 0 ? "+" : "") + valor;

        html += `
            <div class="record-item">
                <span>Partidos jugados</span>
                <strong>${mostrarDiferencia(diferenciaPartidos)}</strong>
                <small>
                    ${anterior.nombre}: ${anterior.partidos} ·
                    ${actual.nombre}: ${actual.partidos}
                </small>
            </div>

            <div class="record-item">
                <span>Promedio de calificación</span>
                <strong>${mostrarDiferencia(diferenciaPromedio.toFixed(2))}</strong>
                <small>
                    ${anterior.promedio.toFixed(2)} → 
                    ${actual.promedio.toFixed(2)}
                </small>
            </div>

            <div class="record-item">
                <span>Victorias</span>
                <strong>${mostrarDiferencia(diferenciaVictorias)}</strong>
                <small>
                    ${anterior.victorias} → ${actual.victorias}
                </small>
            </div>

            ${estadisticas.map(nombre => {
                const diferencia =
                    (actual.estadisticas[nombre] || 0) -
                    (anterior.estadisticas[nombre] || 0);

                return `
                    <div class="record-item">
                        <span>${nombre}</span>
                        <strong>${mostrarDiferencia(diferencia)}</strong>
                        <small>
                            ${anterior.estadisticas[nombre] || 0} →
                            ${actual.estadisticas[nombre] || 0}
                        </small>
                    </div>
                `;
            }).join("")}
        `;
    }

    contenedor.innerHTML = html;
}

// ======================================
// AGREGAR TÍTULO AL PALMARÉS
// ======================================

function agregarTitulo() {
    const titulo = document.getElementById("tituloPalmares").value.trim();
    const equipo = document.getElementById("equipoPalmares").value.trim();
    const fecha = document.getElementById("fechaPalmares").value;
    const descripcion = document.getElementById("descripcionPalmares").value.trim();

    if (!titulo || !equipo || !fecha) {
        alert("Completá el título, equipo y fecha.");
        return;
    }

    const palmares = JSON.parse(
        localStorage.getItem("palmaresJugador") || "[]"
    );

    palmares.push({
        id: Date.now(),
        titulo,
        equipo,
        fecha,
        descripcion
    });

    localStorage.setItem("palmaresJugador", JSON.stringify(palmares));

    document.getElementById("tituloPalmares").value = "";
    document.getElementById("equipoPalmares").value = "";
    document.getElementById("fechaPalmares").value = "";
    document.getElementById("descripcionPalmares").value = "";

    actualizarPalmares();

    alert("¡Título agregado al palmarés!");
}


// ======================================
// MOSTRAR PALMARÉS
// ======================================

function actualizarPalmares() {
    const contenedor = document.getElementById("listaPalmares");

    if (!contenedor) return;

    const palmares = JSON.parse(
        localStorage.getItem("palmaresJugador") || "[]"
    );

    if (palmares.length === 0) {
        contenedor.innerHTML = "<p>Todavía no agregaste títulos.</p>";
        return;
    }

    contenedor.innerHTML = "";

    palmares.forEach(logro => {
        contenedor.innerHTML += `
            <div class="record-item">
                <strong>🏆 ${logro.titulo}</strong>
                <span>${logro.equipo}</span>
                <small>📅 ${logro.fecha}</small>
                ${logro.descripcion ? `<p>${logro.descripcion}</p>` : ""}
                <button type="button" onclick="eliminarTitulo(${logro.id})">
                    Eliminar título
                </button>
            </div>
        `;
    });
}


// ======================================
// ELIMINAR TÍTULO
// ======================================

function eliminarTitulo(id) {
    if (!confirm("¿Querés eliminar este título?")) return;

    const palmares = JSON.parse(
        localStorage.getItem("palmaresJugador") || "[]"
    );

    const actualizados = palmares.filter(logro => logro.id !== id);

    localStorage.setItem("palmaresJugador", JSON.stringify(actualizados));

    actualizarPalmares();
}

function obtenerPartidosDelArquetipo() {
    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const posicion = perfil.posicion;
    const arquetipo = perfil.arquetipos?.[posicion];

    if (!posicion || !arquetipo) return [];

    return obtenerPartidos().filter(partido =>
        partido.posicion === posicion &&
        partido.arquetipo === arquetipo
    );
}


// ======================================
// MI ACTIVIDAD
// ======================================

function actualizarMiActividad() {
    const partidos = obtenerPartidos();

    const ultima = document.getElementById("ultimaActividad");
    const ultimoResultado = document.getElementById("ultimoResultado");
    const equipos = document.getElementById("equiposUtilizados");
    const semanal = document.getElementById("actividadSemanal");
    const dias = document.getElementById("diasConsecutivos");

    if (!ultima || !ultimoResultado || !equipos || !semanal || !dias) return;

    if (partidos.length === 0) {
        ultima.textContent = "Sin actividad";
        ultimoResultado.innerHTML = "<p>Todavía no hay resultados.</p>";
        equipos.textContent = "0";
        semanal.textContent = "0 partidos";
        dias.textContent = "0 días";
        return;
    }

    // Ordenar partidos por fecha
    const ordenados = [...partidos].sort(
        (a, b) => b.fecha.localeCompare(a.fecha)
    );

    // Última actividad
    const fechaUltima = ordenados[0].fecha;
    const [anio, mes, dia] = fechaUltima.split("-");

    ultima.textContent = new Date(
        Number(anio), Number(mes) - 1, Number(dia)
    ).toLocaleDateString("es-AR");

    // Último resultado
const ultimo = ordenados[0];

ultimoResultado.innerHTML = `
    <div class="actividad-partido">
        <strong>${ultimo.equipo}</strong>
        <span>vs ${ultimo.rival}</span>
        <small>${ultimo.resultado} · ${ultimo.calificacion}/10</small>
    </div>
`;

    // Equipos utilizados
    const equiposUnicos = new Set(
        partidos.map(p => p.equipo.trim().toLowerCase())
    );

    equipos.textContent = equiposUnicos.size;

    // Actividad de esta semana (desde el lunes)
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const lunes = new Date(hoy);
    const diaSemana = hoy.getDay();
    lunes.setDate(hoy.getDate() - (diaSemana === 0 ? 6 : diaSemana - 1));

    const fechaHoy = [
        hoy.getFullYear(),
        String(hoy.getMonth() + 1).padStart(2, "0"),
        String(hoy.getDate()).padStart(2, "0")
    ].join("-");

    const fechaLunes = [
        lunes.getFullYear(),
        String(lunes.getMonth() + 1).padStart(2, "0"),
        String(lunes.getDate()).padStart(2, "0")
    ].join("-");

    const partidosSemana = partidos.filter(
        p => p.fecha >= fechaLunes && p.fecha <= fechaHoy
    );

    semanal.textContent = `${partidosSemana.length} partidos`;

    // Días consecutivos jugando
    const fechasUnicas = [...new Set(
        partidos.map(p => p.fecha)
    )].sort().reverse();

    let racha = 1;

    for (let i = 1; i < fechasUnicas.length; i++) {
        const [a1, m1, d1] = fechasUnicas[i - 1].split("-").map(Number);
        const [a2, m2, d2] = fechasUnicas[i].split("-").map(Number);

        const fecha1 = Date.UTC(a1, m1 - 1, d1);
        const fecha2 = Date.UTC(a2, m2 - 1, d2);

        if (fecha1 - fecha2 === 86400000) {
            racha++;
        } else {
            break;
        }
    }

    dias.textContent = `${racha} días`;
}

function actualizarRachasHistoricas() {
    const contenedor = document.getElementById("rachasHistoricas");

    if (!contenedor) return;

    const partidos = obtenerPartidosDelArquetipo();

    if (partidos.length === 0) {
        contenedor.innerHTML = "<p>Todavía no hay partidos registrados.</p>";
        return;
    }

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const arquetipo = perfil.arquetipos?.[perfil.posicion];

    const estadisticaPorArquetipo = {
        "Paragoles": "Atajadas",
        "Portero líbero": "Salidas exitosas",
        "Precursor": "Entradas exitosas",
        "Jefe": "Despejes",
        "Acechador": "Recuperaciones",
        "Disruptor": "Recuperaciones",
        "Reciclador": "Pases completados",
        "Maestro": "Pases clave",
        "Creador": "Asistencias",
        "Chispa": "Regates exitosos",
        "Mago": "Regates exitosos",
        "Rematador": "Goles",
        "Objetivo": "Goles"
    };

    const estadisticaDestacada =
        estadisticaPorArquetipo[arquetipo];

    const ordenados = [...partidos].sort(
        (a, b) => a.fecha.localeCompare(b.fecha)
    );

    function calcularMejorRacha(condicion) {
        let actual = 0;
        let mejor = 0;

        ordenados.forEach(partido => {
            if (condicion(partido)) {
                actual++;
                mejor = Math.max(mejor, actual);
            } else {
                actual = 0;
            }
        });

        return mejor;
    }

    const victorias = calcularMejorRacha(
        partido => partido.resultado === "Victoria"
    );

    const invictos = calcularMejorRacha(
        partido =>
            partido.resultado === "Victoria" ||
            partido.resultado === "Empate"
    );

    const calificaciones8 = calcularMejorRacha(
        partido => Number(partido.calificacion) >= 8
    );

    const rachaEstadistica = calcularMejorRacha(
        partido =>
            Number(partido.estadisticas?.[estadisticaDestacada]) >= 1
    );

    contenedor.innerHTML = `
        <div class="record-item">
            <span>🔥 Mejor racha de victorias</span>
            <strong>${victorias} partidos</strong>
        </div>

        <div class="record-item">
            <span>🛡️ Mejor racha de partidos invictos</span>
            <strong>${invictos} partidos</strong>
        </div>

        <div class="record-item">
            <span>⭐ Mejor racha de calificaciones de 8 o más</span>
            <strong>${calificaciones8} partidos</strong>
        </div>

        <div class="record-item">
            <span>⚽ Mejor racha de ${estadisticaDestacada}</span>
            <strong>${rachaEstadistica} partidos</strong>
        </div>
    `;
}

// ACTUALIZAR LOGROS PERSONALES
function actualizarLogrosPersonales() {
    const contenedor = document.getElementById("logrosPersonales");

    if (!contenedor) return;

    const partidos = obtenerPartidos();

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const posicion = perfil.posicion;

    // NIVELES DESBLOQUEADOS GUARDADOS
    const claveLogros = "logrosDesbloqueados";

    let nivelesGuardados = {};

    try {
        nivelesGuardados = JSON.parse(
            localStorage.getItem(claveLogros) || "{}"
        );
    } catch (error) {
        nivelesGuardados = {};
    }

    const nuevosLogros = [];

    // LOGROS GENERALES
    const victoriasOrdenadas = [...partidos].sort(
        (a, b) => a.fecha.localeCompare(b.fecha)
    );

    let rachaActual = 0;
    let mejorRacha = 0;

    victoriasOrdenadas.forEach(partido => {
        if (partido.resultado === "Victoria") {
            rachaActual++;
            mejorRacha = Math.max(mejorRacha, rachaActual);
        } else {
            rachaActual = 0;
        }
    });

    const logrosGenerales = [
        {
            id: "general_primeros_pasos",
            nombre: "Primeros pasos",
            descripcion: "Partidos jugados",
            icono: "🎮",
            progreso: partidos.length,
            objetivo: 50
        },
        {
            id: "general_veterano",
            nombre: "Veterano",
            descripcion: "Partidos jugados",
            icono: "🏆",
            progreso: partidos.length,
            objetivo: 100
        },
        {
            id: "general_imparable",
            nombre: "Imparable",
            descripcion: "Victorias consecutivas",
            icono: "🔥",
            progreso: mejorRacha,
            objetivo: 10
        }
    ];

    // LOGROS SEGÚN POSICIÓN
    const partidosPosicion = partidos.filter(
        partido => partido.posicion === posicion
    );

    const sumarEstadistica = nombre =>
        partidosPosicion.reduce(
            (total, partido) =>
                total + Number(partido.estadisticas?.[nombre] || 0),
            0
        );

    const partidosConCalificacionAlta = partidosPosicion.filter(
        partido => Number(partido.calificacion) > 8
    ).length;

    let logrosPosicion = [];

    if (posicion === "Arquero") {
        const partidosSinGoles = partidosPosicion.filter(
            partido =>
                Object.hasOwn(partido.estadisticas || {}, "Goles recibidos") &&
                Number(partido.estadisticas["Goles recibidos"]) === 0
        ).length;

        logrosPosicion = [
            {
                id: "arquero_guardian",
                nombre: "Guardián del arco",
                descripcion: "Atajadas",
                icono: "🧤",
                progreso: sumarEstadistica("Atajadas"),
                objetivo: 100
            },
            {
                id: "arquero_arco_protegido",
                nombre: "Arco protegido",
                descripcion: "Partidos sin recibir goles",
                icono: "🧱",
                progreso: partidosSinGoles,
                objetivo: 10
            },
            {
                id: "arquero_elite",
                nombre: "Arquero de élite",
                descripcion: "Partidos con calificación superior a 8",
                icono: "⭐",
                progreso: partidosConCalificacionAlta,
                objetivo: 10
            }
        ];
    }

    if (posicion === "Defensor") {
        logrosPosicion = [
            {
                id: "defensor_muro",
                nombre: "Muro defensivo",
                descripcion: "Despejes",
                icono: "🧱",
                progreso: sumarEstadistica("Despejes"),
                objetivo: 100
            },
            {
                id: "defensor_recuperador",
                nombre: "Recuperador",
                descripcion: "Recuperaciones",
                icono: "🔒",
                progreso: sumarEstadistica("Recuperaciones"),
                objetivo: 100
            },
            {
                id: "defensor_elite",
                nombre: "Defensor de élite",
                descripcion: "Partidos con calificación superior a 8",
                icono: "⭐",
                progreso: partidosConCalificacionAlta,
                objetivo: 10
            }
        ];
    }

    if (posicion === "Mediocampista") {
        logrosPosicion = [
            {
                id: "mediocampista_asistente",
                nombre: "Asistente estrella",
                descripcion: "Asistencias",
                icono: "🎯",
                progreso: sumarEstadistica("Asistencias"),
                objetivo: 100
            },
            {
                id: "mediocampista_precision",
                nombre: "Precisión total",
                descripcion: "Pases completados",
                icono: "🪄",
                progreso: sumarEstadistica("Pases completados"),
                objetivo: 100
            },
            {
                id: "mediocampista_elite",
                nombre: "Mediocampista de élite",
                descripcion: "Partidos con calificación superior a 8",
                icono: "⭐",
                progreso: partidosConCalificacionAlta,
                objetivo: 10
            }
        ];
    }

    if (posicion === "Delantero") {
        logrosPosicion = [
            {
                id: "delantero_goleador",
                nombre: "Goleador",
                descripcion: "Goles",
                icono: "⚽",
                progreso: sumarEstadistica("Goles"),
                objetivo: 50
            },
            {
                id: "delantero_generador",
                nombre: "Generador de juego",
                descripcion: "Asistencias",
                icono: "🎁",
                progreso: sumarEstadistica("Asistencias"),
                objetivo: 25
            },
            {
                id: "delantero_elite",
                nombre: "Delantero de élite",
                descripcion: "Partidos con calificación superior a 8",
                icono: "⭐",
                progreso: partidosConCalificacionAlta,
                objetivo: 10
            }
        ];
    }

    // COMPROBAR NIVELES Y NOTIFICACIONES
    const todosLosLogros = [
        ...logrosGenerales,
        ...logrosPosicion
    ];

    todosLosLogros.forEach(logro => {
        const nivelActual = Math.floor(
            logro.progreso / logro.objetivo
        );

        const nivelGuardado = Number(
            nivelesGuardados[logro.id] || 0
        );

        if (nivelActual > nivelGuardado) {
            for (
                let nivel = nivelGuardado + 1;
                nivel <= nivelActual;
                nivel++
            ) {
                nuevosLogros.push(
                    `${logro.icono} ${logro.nombre} - Nivel ${nivel}`
                );
            }

            nivelesGuardados[logro.id] = nivelActual;
        }
    });

    // GUARDAR LOS NIVELES
    localStorage.setItem(
        claveLogros,
        JSON.stringify(nivelesGuardados)
    );

    // MOSTRAR TARJETAS
    contenedor.innerHTML = todosLosLogros.map(logro => {
        const nivelActual = Math.floor(
            logro.progreso / logro.objetivo
        );

        const nivelDesbloqueado = Number(
            nivelesGuardados[logro.id] || 0
        );

        const progresoNivel = logro.progreso % logro.objetivo;
        const siguienteObjetivo = (nivelActual + 1) * logro.objetivo;
        const porcentaje = (progresoNivel / logro.objetivo) * 100;

        return `
            <div class="logro-tarjeta">
                <div class="logro-encabezado">
                    <span class="logro-icono">${logro.icono}</span>

                    <div class="logro-info">
                        <h3>${logro.nombre}</h3>
                        <p>${logro.descripcion}</p>
                    </div>
                </div>

                <div class="logro-progreso">
                    <span>Nivel ${nivelActual + 1}</span>
                    <strong>${progresoNivel}/${logro.objetivo}</strong>
                </div>

                <div class="logro-barra">
                    <div class="logro-barra-progreso"
                         style="width: ${porcentaje}%">
                    </div>
                </div>

                <span class="logro-estado ${
                    nivelDesbloqueado > 0 ? "desbloqueado" : ""
                }">
                    ${
                        nivelDesbloqueado > 0
                        ? "🏅 Nivel " + nivelDesbloqueado + " desbloqueado"
                        : "Pendiente"
                    }
                </span>

                <p>Siguiente objetivo: ${siguienteObjetivo}</p>
            </div>
        `;
    }).join("");

    // NOTIFICAR NUEVOS LOGROS
    if (nuevosLogros.length > 0) {
        alert(
            "🎉 ¡Felicitaciones, logro desbloqueado!\n\n" +
            nuevosLogros.join("\n") 
        );
    }
}

// EXPORTAR HISTORIAL DE PARTIDOS
function exportarHistorialCSV() {
    const partidos = obtenerPartidos();

    if (partidos.length === 0) {
        alert("Todavía no hay partidos registrados para exportar.");
        return;
    }

    const estadisticasDisponibles = [
        ...new Set(
            partidos.flatMap(partido =>
                Object.keys(partido.estadisticas || {})
            )
        )
    ];

    const encabezados = [
        "Fecha",
        "Rival",
        "Equipo",
        "Posición",
        "Arquetipo",
        "Resultado",
        "Calificación",
        ...estadisticasDisponibles
    ];

    const filas = partidos.map(partido => [
        partido.fecha,
        partido.rival,
        partido.equipo,
        partido.posicion,
        partido.arquetipo,
        partido.resultado,
        partido.calificacion,
        ...estadisticasDisponibles.map(nombre =>
            partido.estadisticas?.[nombre] ?? 0
        )
    ]);

    function escaparCSV(valor) {
        return `"${String(valor ?? "").replace(/"/g, '""')}"`;
    }

    const contenido = [
        encabezados,
        ...filas
    ].map(fila =>
        fila.map(escaparCSV).join(";")
    ).join("\n");

    const archivo = new Blob(
        ["\uFEFF" + contenido],
        { type: "text/csv;charset=utf-8;" }
    );

    const enlace = document.createElement("a");
    const url = URL.createObjectURL(archivo);

    enlace.href = url;
    enlace.download = "Historial_de_partidos.csv";

    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);

    URL.revokeObjectURL(url);

    alert("¡Historial de partidos exportado correctamente!");
}

// EXPORTAR INFORME DE CARRERA PDF
function exportarPDF() {

    if (!window.jspdf) {
        alert("No se pudo cargar la librería PDF. Revisá tu conexión a internet.");
        return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const perfil = JSON.parse(
        localStorage.getItem("perfilJugador") || "{}"
    );

    const partidos = obtenerPartidos();

    if (partidos.length === 0) {
        alert("Necesitás registrar partidos para generar el informe.");
        return;
    }

    const equipos = obtenerEquipos();

    const victorias = partidos.filter(
        p => p.resultado === "Victoria"
    ).length;

    const empates = partidos.filter(
        p => p.resultado === "Empate"
    ).length;

    const derrotas = partidos.filter(
        p => p.resultado === "Derrota"
    ).length;

    const promedio = partidos.reduce(
        (total, p) => total + Number(p.calificacion || 0), 0
    ) / partidos.length;

    const posiciones = {};

    partidos.forEach(partido => {
        const clave = `${partido.posicion} - ${partido.arquetipo}`;

        if (!posiciones[clave]) {
            posiciones[clave] = {
                partidos: 0,
                victorias: 0,
                calificacion: 0
            };
        }

        posiciones[clave].partidos++;
        posiciones[clave].calificacion += Number(partido.calificacion || 0);

        if (partido.resultado === "Victoria") {
            posiciones[clave].victorias++;
        }
    });

    let pagina = 1;
    let y = 20;

    function nuevaPagina() {
        doc.addPage();
        pagina++;
        y = 20;
    }

    function comprobarEspacio(altura = 10) {
        if (y + altura > 275) {
            nuevaPagina();
        }
    }

    function titulo(texto) {
        comprobarEspacio(15);

        doc.setFillColor(198, 40, 40);
        doc.rect(14, y - 6, 182, 11, "F");

        doc.setTextColor(255, 255, 255);
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text(texto, 19, y + 1);

        y += 17;

        doc.setTextColor(35, 35, 35);
    }

    function linea(texto, valor = "") {
        comprobarEspacio(9);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");

        doc.text(String(texto), 18, y);

        if (valor !== "") {
            doc.setFont("helvetica", "bold");
            doc.text(String(valor), 190, y, {
                align: "right"
            });
        }

        y += 8;
    }

    // PORTADA
    doc.setFillColor(198, 40, 40);
    doc.rect(0, 0, 210, 65, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(25);
    doc.setFont("helvetica", "bold");
    doc.text("INFORME DE CARRERA", 105, 28, {
        align: "center"
    });

    doc.setFontSize(13);
    doc.text("CLUBES PRO", 105, 42, {
        align: "center"
    });

    doc.setTextColor(35, 35, 35);

    y = 85;

    doc.setFontSize(19);
    doc.setFont("helvetica", "bold");
    doc.text(perfil.nombre || "Jugador", 18, y);

    y += 12;

    linea("Número de camiseta", perfil.numero || "-");
    linea("Posición actual", perfil.posicion || "-");
    linea(
        "Arquetipo actual",
        perfil.arquetipos?.[perfil.posicion] || "-"
    );

    y += 8;

    // RESUMEN GENERAL
    titulo("RESUMEN DE CARRERA");

    linea("Partidos jugados", partidos.length);
    linea("Victorias", victorias);
    linea("Empates", empates);
    linea("Derrotas", derrotas);
    linea("Promedio de calificación", promedio.toFixed(2) + "/10");
    linea("Equipos registrados", equipos.length);

    y += 5;

    // RENDIMIENTO POR POSICIÓN
    titulo("RENDIMIENTO POR POSICIÓN Y ARQUETIPO");

    Object.entries(posiciones).forEach(([nombre, datos]) => {
        comprobarEspacio(18);

        const promedioPosicion =
            datos.calificacion / datos.partidos;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);

        doc.text(nombre, 18, y);
        y += 6;

        doc.setFont("helvetica", "normal");

        linea("Partidos", datos.partidos);
        linea("Victorias", datos.victorias);
        linea("Promedio", promedioPosicion.toFixed(2) + "/10");

        y += 3;
    });


// RÉCORDS PERSONALES
const perfilActual = JSON.parse(
    localStorage.getItem("perfilJugador") || "{}"
);

const partidosArquetipo = partidos.filter(partido =>
    partido.posicion === perfilActual.posicion &&
    partido.arquetipo === perfilActual.arquetipos?.[perfilActual.posicion]
);

titulo("RÉCORDS PERSONALES");

if (partidosArquetipo.length === 0) {
    linea("Sin partidos registrados para el arquetipo actual");
} else {

    const mejorCalificacion = [...partidosArquetipo].sort(
        (a, b) => Number(b.calificacion) - Number(a.calificacion)
    )[0];

    linea(
        "Mejor calificación",
        mejorCalificacion.calificacion + "/10"
    );

    const recordsPorArquetipo = {
        "Paragoles": ["Atajadas", "Penales atajados"],
        "Portero líbero": ["Salidas exitosas", "Pases largos completados"],
        "Precursor": ["Entradas exitosas", "Intercepciones"],
        "Jefe": ["Despejes", "Bloqueos"],
        "Acechador": ["Recuperaciones", "Entradas exitosas"],
        "Disruptor": ["Recuperaciones", "Entradas exitosas"],
        "Reciclador": ["Pases completados", "Asistencias"],
        "Maestro": ["Pases clave", "Ocasiones creadas"],
        "Creador": ["Asistencias", "Regates exitosos"],
        "Chispa": ["Regates exitosos", "Goles"],
        "Mago": ["Regates exitosos", "Ocasiones creadas"],
        "Rematador": ["Goles", "Tiros al arco"],
        "Objetivo": ["Goles", "Goles de cabeza"]
    };

    const arquetipoActual =
        perfilActual.arquetipos?.[perfilActual.posicion];

    (recordsPorArquetipo[arquetipoActual] || []).forEach(nombre => {
        let maximo = -1;

        partidosArquetipo.forEach(partido => {
            const valor = partido.estadisticas?.[nombre];

            if (valor === undefined || valor === null || valor === "") return;

            const numero = Number(valor);

            if (Number.isFinite(numero) && numero > maximo) {
                maximo = numero;
            }
        });

        linea(nombre, maximo >= 0 ? maximo : "Sin datos");
    });

    const ordenados = [...partidosArquetipo].sort(
        (a, b) => a.fecha.localeCompare(b.fecha)
    );

    let racha = 0;
    let mejorRacha = 0;

    ordenados.forEach(partido => {
        if (partido.resultado.toLowerCase() === "victoria") {
            racha++;
            mejorRacha = Math.max(mejorRacha, racha);
        } else {
            racha = 0;
        }
    });

    linea("Mejor racha de victorias", mejorRacha);

    const sesiones = {};

    partidosArquetipo.forEach(partido => {
        sesiones[partido.fecha] = (sesiones[partido.fecha] || 0) + 1;
    });

    const mejorSesion = Object.entries(sesiones).sort(
        (a, b) => b[1] - a[1]
    )[0];

    linea("Más partidos en una sesión", mejorSesion[1]);
}

  // RACHAS HISTÓRICAS

titulo("RACHAS HISTÓRICAS");

if (partidosArquetipo.length === 0) {
    linea("Sin partidos registrados para el arquetipo actual");
} else {

    const arquetipoRachas =
        perfilActual.arquetipos?.[perfilActual.posicion];

    const estadisticaPorArquetipo = {
        "Paragoles": "Atajadas",
        "Portero líbero": "Salidas exitosas",
        "Precursor": "Entradas exitosas",
        "Jefe": "Despejes",
        "Acechador": "Recuperaciones",
        "Disruptor": "Recuperaciones",
        "Reciclador": "Pases completados",
        "Maestro": "Pases clave",
        "Creador": "Asistencias",
        "Chispa": "Regates exitosos",
        "Mago": "Regates exitosos",
        "Rematador": "Goles",
        "Objetivo": "Goles"
    };

    const estadisticaDestacada =
        estadisticaPorArquetipo[arquetipoRachas];

    const ordenadosRachas = [...partidosArquetipo].sort(
        (a, b) => a.fecha.localeCompare(b.fecha)
    );

    function calcularMejorRachaPDF(condicion) {
        let actual = 0;
        let mejor = 0;

        ordenadosRachas.forEach(partido => {
            if (condicion(partido)) {
                actual++;
                mejor = Math.max(mejor, actual);
            } else {
                actual = 0;
            }
        });

        return mejor;
    }

    const rachaVictorias = calcularMejorRachaPDF(
        partido => partido.resultado === "Victoria"
    );

    const rachaInvictos = calcularMejorRachaPDF(
        partido =>
            partido.resultado === "Victoria" ||
            partido.resultado === "Empate"
    );

    const rachaCalificaciones = calcularMejorRachaPDF(
        partido => Number(partido.calificacion) >= 8
    );

    const rachaEstadistica = calcularMejorRachaPDF(
        partido =>
            Number(partido.estadisticas?.[estadisticaDestacada]) >= 1
    );

    linea("Mejor racha de victorias", rachaVictorias + " partidos");
    linea("Mejor racha de partidos invictos", rachaInvictos + " partidos");
    linea("Racha de calificaciones de 8 o más", rachaCalificaciones + " partidos");
    linea("Racha de " + estadisticaDestacada, rachaEstadistica + " partidos");
}

   // LOGROS PERSONALES

titulo("LOGROS PERSONALES");

const partidosPosicionPDF = partidos.filter(
    partido => partido.posicion === perfilActual.posicion
);

const claveLogrosPDF = "logrosDesbloqueados";

const nivelesLogrosPDF = JSON.parse(
    localStorage.getItem(claveLogrosPDF) || "{}"
);

const sumarEstadisticaPDF = nombre =>
    partidosPosicionPDF.reduce(
        (total, partido) =>
            total + Number(partido.estadisticas?.[nombre] || 0),
        0
    );

let rachaVictoriasPDF = 0;
let mejorRachaPDF = 0;

[...partidos].sort(
    (a, b) => a.fecha.localeCompare(b.fecha)
).forEach(partido => {
    if (partido.resultado === "Victoria") {
        rachaVictoriasPDF++;
        mejorRachaPDF = Math.max(
            mejorRachaPDF,
            rachaVictoriasPDF
        );
    } else {
        rachaVictoriasPDF = 0;
    }
});

const partidosAltaCalificacionPDF =
    partidosPosicionPDF.filter(
        partido => Number(partido.calificacion) > 8
    ).length;

const logrosGeneralesPDF = [
    {
        id: "general_primeros_pasos",
        nombre: "Primeros pasos",
        descripcion: "Partidos jugados",
        progreso: partidos.length,
        objetivo: 50
    },
    {
        id: "general_veterano",
        nombre: "Veterano",
        descripcion: "Partidos jugados",
        progreso: partidos.length,
        objetivo: 100
    },
    {
        id: "general_imparable",
        nombre: "Imparable",
        descripcion: "Victorias consecutivas",
        progreso: mejorRachaPDF,
        objetivo: 10
    }
];

let logrosPosicionPDF = [];

if (perfilActual.posicion === "Arquero") {
    const partidosSinGolesPDF = partidosPosicionPDF.filter(
        partido =>
            Object.prototype.hasOwnProperty.call(
                partido.estadisticas || {},
                "Goles recibidos"
            ) &&
            Number(partido.estadisticas["Goles recibidos"]) === 0
    ).length;

    logrosPosicionPDF = [
        {
            id: "arquero_guardian",
            nombre: "Guardián del arco",
            descripcion: "Atajadas",
            progreso: sumarEstadisticaPDF("Atajadas"),
            objetivo: 100
        },
        {
            id: "arquero_arco_protegido",
            nombre: "Arco protegido",
            descripcion: "Partidos sin recibir goles",
            progreso: partidosSinGolesPDF,
            objetivo: 10
        },
        {
            id: "arquero_elite",
            nombre: "Arquero de élite",
            descripcion: "Calificaciones superiores a 8",
            progreso: partidosAltaCalificacionPDF,
            objetivo: 10
        }
    ];
}

if (perfilActual.posicion === "Defensor") {
    logrosPosicionPDF = [
        {
            id: "defensor_muro",
            nombre: "Muro defensivo",
            descripcion: "Despejes",
            progreso: sumarEstadisticaPDF("Despejes"),
            objetivo: 100
        },
        {
            id: "defensor_recuperador",
            nombre: "Recuperador",
            descripcion: "Recuperaciones",
            progreso: sumarEstadisticaPDF("Recuperaciones"),
            objetivo: 100
        },
        {
            id: "defensor_elite",
            nombre: "Defensor de élite",
            descripcion: "Calificaciones superiores a 8",
            progreso: partidosAltaCalificacionPDF,
            objetivo: 10
        }
    ];
}

if (perfilActual.posicion === "Mediocampista") {
    logrosPosicionPDF = [
        {
            id: "mediocampista_asistente",
            nombre: "Asistente estrella",
            descripcion: "Asistencias",
            progreso: sumarEstadisticaPDF("Asistencias"),
            objetivo: 100
        },
        {
            id: "mediocampista_precision",
            nombre: "Precisión total",
            descripcion: "Pases completados",
            progreso: sumarEstadisticaPDF("Pases completados"),
            objetivo: 100
        },
        {
            id: "mediocampista_elite",
            nombre: "Mediocampista de élite",
            descripcion: "Calificaciones superiores a 8",
            progreso: partidosAltaCalificacionPDF,
            objetivo: 10
        }
    ];
}

if (perfilActual.posicion === "Delantero") {
    logrosPosicionPDF = [
        {
            id: "delantero_goleador",
            nombre: "Goleador",
            descripcion: "Goles",
            progreso: sumarEstadisticaPDF("Goles"),
            objetivo: 50
        },
        {
            id: "delantero_generador",
            nombre: "Generador de juego",
            descripcion: "Asistencias",
            progreso: sumarEstadisticaPDF("Asistencias"),
            objetivo: 25
        },
        {
            id: "delantero_elite",
            nombre: "Delantero de élite",
            descripcion: "Calificaciones superiores a 8",
            progreso: partidosAltaCalificacionPDF,
            objetivo: 10
        }
    ];
}

const todosLosLogrosPDF = [
    ...logrosGeneralesPDF,
    ...logrosPosicionPDF
];

todosLosLogrosPDF.forEach(logro => {
    const nivel = Math.floor(
        logro.progreso / logro.objetivo
    );

    const progresoNivel =
        logro.progreso % logro.objetivo;

    const nivelDesbloqueado = Number(
        nivelesLogrosPDF[logro.id] || 0
    );

    linea(logro.nombre);

    linea(
        logro.descripcion,
        `${progresoNivel}/${logro.objetivo}`
    );

    linea(
        "Nivel " + (nivel + 1),
        nivelDesbloqueado > 0
            ? "Nivel " + nivelDesbloqueado + " desbloqueado"
            : "Pendiente"
    );

    linea(
        "Siguiente objetivo",
        (nivel + 1) * logro.objetivo
    );

    y += 3;
});


  // MI PALMARÉS

titulo("MI PALMARÉS");

const palmaresPDF = JSON.parse(
    localStorage.getItem("palmaresJugador") || "[]"
);

if (palmaresPDF.length === 0) {
    linea("Todavía no hay títulos registrados.");
} else {
    palmaresPDF.forEach(logro => {
        linea("Título", logro.titulo || "-");
        linea("Equipo", logro.equipo || "-");
        linea("Fecha", logro.fecha || "-");

        if (logro.descripcion) {
            linea("Descripción", logro.descripcion);
        }

        y += 3;
    });
}
  

    // EQUIPOS
    titulo("EQUIPOS REGISTRADOS");

    if (equipos.length === 0) {
        linea("Sin equipos registrados");
    } else {
        equipos.forEach(equipo => {
            const nombre = typeof equipo === "string"
                ? equipo
                : equipo.nombre || "Equipo";

            linea("Equipo", nombre);
        });
    }

    // MEJORES PARTIDOS
    titulo("MEJORES PARTIDOS");

    const mejoresPartidos = [...partidos]
        .sort((a, b) =>
            Number(b.calificacion) - Number(a.calificacion)
        )
        .slice(0, 5);

    mejoresPartidos.forEach(partido => {
        comprobarEspacio(16);

        doc.setFont("helvetica", "bold");
        doc.text(
            `${partido.calificacion}/10 - ${partido.equipo}`,
            18,
            y
        );

        y += 6;

        doc.setFont("helvetica", "normal");
        doc.text(
            `Rival: ${partido.rival} | ${partido.resultado} | ${partido.fecha}`,
            18,
            y
        );

        y += 9;
    });

    // HISTORIAL COMPLETO
    nuevaPagina();

    titulo("HISTORIAL DE PARTIDOS");

    partidos.forEach((partido, indice) => {
        comprobarEspacio(35);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);

        doc.text(
            `${indice + 1}. ${partido.equipo} - vs ${partido.rival}`,
            18,
            y
        );

        y += 6;

        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);

        doc.text(
            `Fecha: ${partido.fecha} | ${partido.posicion} | ${partido.arquetipo}`,
            18,
            y
        );

        y += 5;

        doc.text(
            `Resultado: ${partido.resultado} | Calificación: ${partido.calificacion}/10`,
            18,
            y
        );

        y += 5;

        const estadisticas = Object.entries(
            partido.estadisticas || {}
        ).map(([nombre, valor]) => `${nombre}: ${valor}`);

        if (estadisticas.length > 0) {
            const texto = doc.splitTextToSize(
                estadisticas.join(" | "),
                175
            );

            comprobarEspacio(texto.length * 4 + 4);

            doc.text(texto, 18, y);
            y += texto.length * 4 + 4;
        } else {
            y += 3;
        }

        doc.setDrawColor(220, 220, 220);
        doc.line(18, y, 192, y);

        y += 8;
    });

    // NUMERACIÓN DE PÁGINAS
    const totalPaginas = doc.internal.getNumberOfPages();

    for (let i = 1; i <= totalPaginas; i++) {
        doc.setPage(i);

        doc.setFontSize(8);
        doc.setTextColor(120, 120, 120);

        doc.text(
            `Mi Clubes Pro - Página ${i} de ${totalPaginas}`,
            105,
            290,
            { align: "center" }
        );
    }

    doc.save("Informe_de_carrera.pdf");

    alert("¡Informe PDF generado correctamente!");
}