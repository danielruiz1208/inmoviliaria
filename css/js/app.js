document.addEventListener("DOMContentLoaded", () => {
  /* ============================= */
  /* CONFIGURACIÓN GENERAL */
  /* ============================= */

  const COSTO_POR_DEPARTAMENTO = 5;

  const URL_GOOGLE_SCRIPT =
    "https://script.google.com/macros/s/AKfycbz2oKfmjN3pBo7Rnhti4swmiQawfpZyBCPjyreFZ008Wvc9kevjEWSkg4GD_mHiEPYD/exec";

  const TIPOS_ARCHIVO_PERMITIDOS = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/jpg",
    "application/pdf",
  ];

  /* ============================= */
  /* ELEMENTOS DEL DOM */
  /* ============================= */

  const elementos = {
    contenedor: document.getElementById("contenedor"),
    cantidadSeleccionados: document.getElementById("cantidadSeleccionados"),
    montoTotal: document.getElementById("montoTotal"),
    btnSolicitarInfo: document.getElementById("btnSolicitarInfo"),

    modalSolicitud: document.getElementById("modalSolicitud"),
    listaDepartamentosModal: document.getElementById("listaDepartamentosModal"),
    cantidadModal: document.getElementById("cantidadModal"),
    totalModal: document.getElementById("totalModal"),

    formSolicitud: document.getElementById("formSolicitud"),
    nombre: document.getElementById("nombre"),
    celular: document.getElementById("celular"),
    correo: document.getElementById("correo"),
    observaciones: document.getElementById("observaciones"),
    comprobante: document.getElementById("comprobante"),

    mensajePreparado: document.getElementById("mensajePreparado"),
  };

  validarElementosBase();

  /* ============================= */
  /* DATOS DE DEPARTAMENTOS */
  /* ============================= */

  const departamentos = [
    {
      imagen: "a1.jpg",
      categoria: "1 Dormitorio",
      codigo: "A1-001",
      direccion: "Miraflores, entre Av. Saavedra y calle Villalobos",
      descripcion:
        "1 dormitorio, 1 baño, cocina integrada y buena iluminación.",
    },
    {
      imagen: "a2.jpg",
      categoria: "1 Dormitorio",
      codigo: "A1-002",
      direccion: "Miraflores, cerca de Plaza Triangular",
      descripcion:
        "1 dormitorio, 1 baño, ambiente cómodo y acceso rápido al transporte.",
    },
    {
      imagen: "a3.jpg",
      categoria: "1 Dormitorio",
      codigo: "A1-003",
      direccion: "Sopocachi, entre Av. 6 de Agosto y Rosendo Gutiérrez",
      descripcion: "1 dormitorio, 1 baño, cocina pequeña y ambiente funcional.",
    },
    {
      imagen: "a4.jpg",
      categoria: "1 Dormitorio",
      codigo: "A1-004",
      direccion: "Sopocachi, cerca de Plaza Abaroa",
      descripcion: "1 dormitorio, 1 baño, buena ventilación y zona tranquila.",
    },
    {
      imagen: "a5.jpg",
      categoria: "1 Dormitorio",
      codigo: "A1-005",
      direccion: "Miraflores, entre Av. Busch y calle Panamá",
      descripcion: "1 dormitorio, 1 baño, ideal para estudiante o profesional.",
    },
    {
      imagen: "a6.jpg",
      categoria: "1 Dormitorio",
      codigo: "A1-006",
      direccion: "Sopocachi, entre calle Ecuador y Av. 20 de Octubre",
      descripcion:
        "1 dormitorio, 1 baño, espacios prácticos y buena ubicación.",
    },

    {
      imagen: "b1.jpg",
      categoria: "2 Dormitorios",
      codigo: "B2-001",
      direccion: "Miraflores, entre Av. Saavedra y calle Claudio Sanjinés",
      descripcion: "2 dormitorios, 1 baño, sala amplia y cocina independiente.",
    },
    {
      imagen: "b2.jpg",
      categoria: "2 Dormitorios",
      codigo: "B2-002",
      direccion: "Miraflores, cerca del Estadio Hernando Siles",
      descripcion:
        "2 dormitorios, 2 baños, ideal para pareja o familia pequeña.",
    },
    {
      imagen: "b3.jpg",
      categoria: "2 Dormitorios",
      codigo: "B2-003",
      direccion: "Sopocachi, entre Av. Arce y calle Belisario Salinas",
      descripcion:
        "2 dormitorios, 1 baño, buena distribución y ambientes iluminados.",
    },
    {
      imagen: "b4.jpg",
      categoria: "2 Dormitorios",
      codigo: "B2-004",
      direccion: "Sopocachi, cerca de Plaza España",
      descripcion: "2 dormitorios, 2 baños, sala comedor y cocina equipada.",
    },
    {
      imagen: "b5.jpg",
      categoria: "2 Dormitorios",
      codigo: "B2-005",
      direccion: "Miraflores, entre Av. Busch y calle Díaz Romero",
      descripcion:
        "2 dormitorios, 1 baño, cómodo y cercano a servicios principales.",
    },
    {
      imagen: "b6.jpg",
      categoria: "2 Dormitorios",
      codigo: "B2-006",
      direccion: "Sopocachi, entre Av. 20 de Octubre y calle Aspiazu",
      descripcion:
        "2 dormitorios, 2 baños, ambientes espaciosos y buena ubicación.",
    },

    {
      imagen: "c1.jpg",
      categoria: "3 Dormitorios",
      codigo: "C3-001",
      direccion: "Miraflores, cerca de Av. Saavedra y Plaza Triangular",
      descripcion:
        "3 dormitorios, 2 baños, sala familiar y cocina independiente.",
    },
    {
      imagen: "c2.jpg",
      categoria: "3 Dormitorios",
      codigo: "C3-002",
      direccion: "Miraflores, entre Av. Busch y calle Villalobos",
      descripcion:
        "3 dormitorios, 2 baños, ambientes amplios y buena iluminación.",
    },
    {
      imagen: "c3.jpg",
      categoria: "3 Dormitorios",
      codigo: "C3-003",
      direccion: "Sopocachi, entre Av. 6 de Agosto y calle Guachalla",
      descripcion:
        "3 dormitorios, 2 baños, excelente distribución y buena vista.",
    },
    {
      imagen: "c4.jpg",
      categoria: "3 Dormitorios",
      codigo: "C3-004",
      direccion: "Sopocachi, cerca de Plaza Abaroa",
      descripcion: "3 dormitorios, 3 baños, cómodo para familia grande.",
    },
    {
      imagen: "c5.jpg",
      categoria: "3 Dormitorios",
      codigo: "C3-005",
      direccion: "Miraflores, entre Av. Saavedra y calle Panamá",
      descripcion:
        "3 dormitorios, 2 baños, sala comedor amplia y cocina cerrada.",
    },
    {
      imagen: "c6.jpg",
      categoria: "3 Dormitorios",
      codigo: "C3-006",
      direccion: "Sopocachi, entre Av. Arce y calle Rosendo Gutiérrez",
      descripcion:
        "3 dormitorios, 3 baños, ubicación céntrica y ambientes familiares.",
    },
  ];

  /* ============================= */
  /* INICIALIZACIÓN */
  /* ============================= */

  renderizarDepartamentos();
  asignarEventos();

  /* ============================= */
  /* FUNCIONES DE VALIDACIÓN */
  /* ============================= */

  function validarElementosBase() {
    const elementosObligatorios = [
      elementos.contenedor,
      elementos.cantidadSeleccionados,
      elementos.montoTotal,
      elementos.btnSolicitarInfo,
      elementos.formSolicitud,
      elementos.comprobante,
    ];

    const existeError = elementosObligatorios.some((elemento) => !elemento);

    if (existeError) {
      alert(
        "Error: faltan elementos importantes en el HTML. Revise los ID del formulario.",
      );
      throw new Error("Faltan elementos obligatorios del DOM.");
    }
  }

  function validarArchivo(archivo) {
    if (!archivo) {
      alert("Debe subir el comprobante de pago.");
      return false;
    }

    if (!TIPOS_ARCHIVO_PERMITIDOS.includes(archivo.type)) {
      alert("El comprobante debe ser una imagen o un archivo PDF.");
      return false;
    }

    return true;
  }

  /* ============================= */
  /* RENDERIZADO DE TARJETAS */
  /* ============================= */

  function renderizarDepartamentos() {
    let categoriaActual = "";
    let row = null;
    let columnas = 0;

    departamentos.forEach((depa) => {
      if (depa.categoria !== categoriaActual) {
        categoriaActual = depa.categoria;
        columnas = 0;

        const titulo = crearTituloCategoria(depa.categoria);
        elementos.contenedor.appendChild(titulo);

        row = crearFila();
        elementos.contenedor.appendChild(row);
      }

      if (columnas === 3) {
        row = crearFila();
        elementos.contenedor.appendChild(row);
        columnas = 0;
      }

      const columna = crearTarjetaDepartamento(depa);
      row.appendChild(columna);
      columnas++;
    });
  }

  function crearTituloCategoria(categoria) {
    const titulo = document.createElement("h2");
    titulo.className = "categoria";
    titulo.textContent = `Departamentos de ${categoria}`;

    return titulo;
  }

  function crearFila() {
    const row = document.createElement("div");
    row.className = "row";

    return row;
  }

  function crearTarjetaDepartamento(depa) {
    const columna = document.createElement("div");
    columna.className = "col-lg-4 col-md-6 col-sm-12 mb-4";

    columna.innerHTML = `
      <article class="card-depa" data-codigo="${depa.codigo}">
        <img src="img/${depa.imagen}" alt="${depa.codigo}">

        <div class="card-body">
          <h5>${depa.categoria}</h5>

          <p>${depa.descripcion}</p>

          <p class="direccion">
            <strong>Dirección referencial:</strong><br>
            ${depa.direccion}
          </p>

          <p class="codigo">Código: ${depa.codigo}</p>
        </div>
      </article>
    `;

    return columna;
  }

  /* ============================= */
  /* EVENTOS */
  /* ============================= */

  function asignarEventos() {
    document.querySelectorAll(".card-depa").forEach((tarjeta) => {
      tarjeta.addEventListener("click", () => {
        tarjeta.classList.toggle("selected");
        actualizarResumenSuperior();
      });
    });

    elementos.btnSolicitarInfo.addEventListener("click", abrirModalSolicitud);
    elementos.formSolicitud.addEventListener("submit", enviarSolicitud);
  }

  function abrirModalSolicitud() {
    const seleccionadas = obtenerTarjetasSeleccionadas();

    if (seleccionadas.length === 0) {
      alert(
        "Debe seleccionar al menos un departamento para solicitar información.",
      );
      return;
    }

    const codigos = obtenerCodigosSeleccionados();
    const totalSeleccionadas = seleccionadas.length;
    const totalPagar = calcularTotal(totalSeleccionadas);

    elementos.listaDepartamentosModal.textContent = codigos.join(", ");
    elementos.cantidadModal.textContent = `${totalSeleccionadas} departamento(s)`;
    elementos.totalModal.textContent = `${totalPagar} Bs`;

    elementos.formSolicitud.reset();
    ocultarMensajePreparado();

    const modal = new bootstrap.Modal(elementos.modalSolicitud);
    modal.show();
  }

  async function enviarSolicitud(event) {
    event.preventDefault();

    const seleccionadas = obtenerTarjetasSeleccionadas();

    if (seleccionadas.length === 0) {
      alert("Debe seleccionar al menos un departamento.");
      return;
    }

    const archivo = elementos.comprobante.files[0];

    if (!validarArchivo(archivo)) {
      return;
    }

    const botonEnviar = elementos.formSolicitud.querySelector(
      ".btn-reservar-final",
    );
    const textoOriginalBoton = botonEnviar.textContent;

    try {
      botonEnviar.disabled = true;
      botonEnviar.textContent = "Enviando solicitud...";

      const datosSolicitud = await construirDatosSolicitud(archivo);

      await fetch(URL_GOOGLE_SCRIPT, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(datosSolicitud),
      });

      mostrarConfirmacionEnvio(datosSolicitud);
      limpiarFormularioYSeleccion();
    } catch (error) {
      console.error(error);

      alert(
        "Ocurrió un error al enviar la solicitud.\n\n" +
          "Detalle: " +
          error.message,
      );
    } finally {
      botonEnviar.disabled = false;
      botonEnviar.textContent = textoOriginalBoton;
    }
  }

  /* ============================= */
  /* DATOS Y CÁLCULOS */
  /* ============================= */

  function obtenerTarjetasSeleccionadas() {
    return document.querySelectorAll(".card-depa.selected");
  }

  function obtenerCodigosSeleccionados() {
    return Array.from(obtenerTarjetasSeleccionadas()).map((tarjeta) => {
      return tarjeta.dataset.codigo;
    });
  }

  function calcularTotal(cantidad) {
    return cantidad * COSTO_POR_DEPARTAMENTO;
  }

  function actualizarResumenSuperior() {
    const cantidad = obtenerTarjetasSeleccionadas().length;
    const total = calcularTotal(cantidad);

    elementos.cantidadSeleccionados.textContent = cantidad;
    elementos.montoTotal.textContent = `${total} Bs`;
  }

  async function construirDatosSolicitud(archivo) {
    const codigos = obtenerCodigosSeleccionados();
    const cantidad = codigos.length;
    const total = calcularTotal(cantidad);
    const archivoBase64 = await convertirArchivoABase64(archivo);

    return {
      nombre: elementos.nombre.value.trim(),
      celular: elementos.celular.value.trim(),
      correo: elementos.correo.value.trim(),
      observaciones:
        elementos.observaciones.value.trim() || "Sin observaciones",

      solicitud: codigos.join(", "),
      cantidadDepartamentos: cantidad,
      totalPagar: total,

      comprobanteNombre: archivo.name,
      comprobanteTipo: archivo.type,
      comprobanteBase64: archivoBase64,
    };
  }

  function convertirArchivoABase64(archivo) {
    return new Promise((resolve, reject) => {
      const lector = new FileReader();

      lector.onload = () => {
        const resultado = lector.result;
        const base64 = resultado.split(",")[1];
        resolve(base64);
      };

      lector.onerror = () => {
        reject(new Error("No se pudo leer el archivo."));
      };

      lector.readAsDataURL(archivo);
    });
  }

  /* ============================= */
  /* RESPUESTA VISUAL */
  /* ============================= */

  function mostrarConfirmacionEnvio(datosSolicitud) {
    if (elementos.mensajePreparado) {
      elementos.mensajePreparado.classList.remove("d-none");
      elementos.mensajePreparado.textContent =
        "Solicitud enviada correctamente. Revise Google Sheets para confirmar el registro.";
    }

    alert(
      "Solicitud enviada correctamente.\n\n" +
        "Cantidad de departamentos: " +
        datosSolicitud.cantidadDepartamentos +
        "\n" +
        "Total a pagar: " +
        datosSolicitud.totalPagar +
        " Bs",
    );
  }

  function ocultarMensajePreparado() {
    if (elementos.mensajePreparado) {
      elementos.mensajePreparado.classList.add("d-none");
    }
  }

  function limpiarFormularioYSeleccion() {
    const modal = bootstrap.Modal.getInstance(elementos.modalSolicitud);

    if (modal) {
      modal.hide();
    }

    elementos.formSolicitud.reset();

    document.querySelectorAll(".card-depa.selected").forEach((tarjeta) => {
      tarjeta.classList.remove("selected");
    });

    actualizarResumenSuperior();
  }
});
