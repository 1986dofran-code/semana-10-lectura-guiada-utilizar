// Semana 10 - Observación de resultados y salidas
// Este archivo tiene una versión inicial. Busca las marcas TODO-S10 para mejorar el sistema.

const objetivoSistema = "Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.";

const casosPrueba = [
  {
    id: 1,
    descripcion: "Datos normales",
    entrada: { dia: "Lunes", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "exito"
  },
  {
    id: 2,
    descripcion: "Campo obligatorio vacío",
    entrada: { dia: "", leche: "10", maiz: "20", responsable: "Ana" },
    esperadoTipo: "error"
  },
  {
    id: 3,
    descripcion: "Dato no numérico",
    entrada: { dia: "Martes", leche: "abc", maiz: "20", responsable: "Luis" },
    esperadoTipo: "error"
  },
  {
    id: 4,
    descripcion: "Cantidad negativa",
    entrada: { dia: "Miércoles", leche: "-5", maiz: "15", responsable: "Marta" },
    esperadoTipo: "error"
  },
  {
    id: 5,
    descripcion: "Cantidad en cero",
    entrada: { dia: "Jueves", leche: "0", maiz: "12", responsable: "Pedro" },
    esperadoTipo: "advertencia"
  },
  {
    id: 6,
    descripcion: "Producción baja",
    entrada: { dia: "Viernes", leche: "3", maiz: "8", responsable: "Sofía" },
    esperadoTipo: "advertencia"
  },
  {
    id: 7,
    descripcion: "Cantidad inusualmente alta",
    entrada: { dia: "Sábado", leche: "99999", maiz: "2000", responsable: "Elena" },
    esperadoTipo: "advertencia"
  }
];

let elementos;

function obtenerDatosFormulario() {
  return {
    dia: elementos.dia.value,
    leche: elementos.leche.value,
    maiz: elementos.maiz.value,
    responsable: elementos.responsable.value
  };
}

// TODO-S10-JS-01: Esta función genera una salida inicial, pero todavía no valida bien.
// Se mejora para convertir cantidades, rechazar campos vacíos, negativos y datos no numéricos.
function procesarRegistro(datos) {
  const dia = datos.dia.trim();
  const responsable = datos.responsable.trim();
  const lecheTexto = datos.leche.trim();
  const maizTexto = datos.maiz.trim();

  const errores = [];
  const advertencias = [];

  if (!dia) errores.push("El campo Día o fecha es obligatorio.");
  if (!responsable) errores.push("El campo Responsable es obligatorio.");
  if (!lecheTexto) errores.push("El campo Litros de leche es obligatorio.");
  if (!maizTexto) errores.push("El campo Kilos de maíz es obligatorio.");

  const leche = Number(lecheTexto);
  const maiz = Number(maizTexto);

  if (!errores.length) {
    if (Number.isNaN(leche)) errores.push("La cantidad de leche debe ser un número válido.");
    if (Number.isNaN(maiz)) errores.push("La cantidad de maíz debe ser un número válido.");
  }

  if (!errores.length) {
    if (leche < 0) errores.push("La cantidad de leche no puede ser negativa.");
    if (maiz < 0) errores.push("La cantidad de maíz no puede ser negativa.");
  }

  if (errores.length) {
    return {
      tipo: "error",
      mensaje: `Error: ${errores.join(" ")}`,
      entrada: { dia, responsable, leche: lecheTexto, maiz: maizTexto },
      total: null
    };
  }

  if (leche === 0 || maiz === 0) {
    advertencias.push("Al menos una cantidad es cero; verifica si el registro es correcto.");
  }

  if ((leche > 0 && leche < 5) || (maiz > 0 && maiz < 10)) {
    advertencias.push("Alguna cantidad es baja y puede indicar una producción insuficiente.");
  }

  if (leche > 5000 || maiz > 1500) {
    advertencias.push("Alguna cantidad es inusualmente alta y puede ser un error de captura.");
  }

  const total = leche + maiz;

  if (advertencias.length) {
    return {
      tipo: "advertencia",
      mensaje: `Advertencia: ${advertencias.join(" ")}`,
      entrada: { dia, responsable, leche, maiz },
      total
    };
  }

  return {
    tipo: "exito",
    mensaje: `Éxito: registro válido. Total reportado = ${leche} litros de leche + ${maiz} kg de maíz = ${total}.`,
    entrada: { dia, responsable, leche, maiz },
    total
  };
}

// TODO-S10-JS-02: Mejora esta función para explicar el tipo de mensaje generado.
function interpretarMensaje(resultado) {
  if (resultado.tipo === "error") {
    return "Error: el sistema detectó un problema y no procesó el registro. Revisa los datos ingresados.";
  }

  if (resultado.tipo === "advertencia") {
    return "Advertencia: el registro se procesó, pero hay valores inusuales que requieren revisión.";
  }

  if (resultado.tipo === "exito") {
    return "Éxito: el registro cumple el objetivo y la salida es correcta para los datos ingresados.";
  }

  return "Mensaje desconocido: revisa el resultado del sistema.";
}

// TODO-S10-JS-03: Mejora esta función para comparar esperado vs. obtenido.
function validarObjetivo(resultado, esperadoTipo) {
  const cumple = resultado.tipo === esperadoTipo;
  const mensajeBase = `Se esperaba '${esperadoTipo}' y se obtuvo '${resultado.tipo}'.`;

  if (cumple) {
    return {
      cumple: true,
      detalle: `Cumple: ${mensajeBase}`
    };
  }

  let detalle = `No cumple: ${mensajeBase}`;

  if (esperadoTipo === "exito" && resultado.tipo === "advertencia") {
    detalle = `No cumple: el resultado obtuvo advertencia cuando se esperaba un éxito. ${mensajeBase}`;
  }

  if (esperadoTipo === "advertencia" && resultado.tipo === "exito") {
    detalle = `No cumple: el sistema no advirtió un valor inusual. ${mensajeBase}`;
  }

  if (esperadoTipo === "error" && resultado.tipo === "exito") {
    detalle = `No cumple: se aceptó un registro erróneo. ${mensajeBase}`;
  }

  return {
    cumple: false,
    detalle
  };
}

function mostrarSalida(resultado, esperadoTipo = null) {
  elementos.salidaSistema.textContent = resultado.mensaje;
  elementos.salidaSistema.className = `salida ${resultado.tipo}`;
  elementos.interpretacion.textContent = interpretarMensaje(resultado);

  if (esperadoTipo) {
    const validacion = validarObjetivo(resultado, esperadoTipo);
    elementos.validacionObjetivo.textContent = validacion.detalle;
  } else {
    elementos.validacionObjetivo.textContent = "Validación pendiente: ejecuta un caso de prueba o compara con un objetivo esperado.";
  }

  console.log("Salida generada:", resultado);
}

function validarFormulario() {
  const datos = obtenerDatosFormulario();
  const resultado = procesarRegistro(datos);
  mostrarSalida(resultado);
}

// TODO-S10-JS-04: Revisa cómo se construye la tabla y mejora la interpretación de cada caso.
function ejecutarCasosPrueba() {
  elementos.tablaPruebas.innerHTML = "";

  casosPrueba.forEach((caso) => {
    const resultado = procesarRegistro(caso.entrada);
    const validacion = validarObjetivo(resultado, caso.esperadoTipo);
    const interpretacion = interpretarMensaje(resultado);

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${caso.id}. ${caso.descripcion}</td>
      <td>Día: ${caso.entrada.dia || "(vacío)"}<br>Leche: ${caso.entrada.leche}<br>Maíz: ${caso.entrada.maiz}<br>Responsable: ${caso.entrada.responsable}</td>
      <td>${caso.esperadoTipo}</td>
      <td>${resultado.tipo}</td>
      <td>${validacion.cumple ? "Sí" : "No"}</td>
      <td>${interpretacion}</td>
    `;
    elementos.tablaPruebas.appendChild(fila);
  });
}

function limpiar() {
  elementos.dia.value = "";
  elementos.leche.value = "";
  elementos.maiz.value = "";
  elementos.responsable.value = "";
  elementos.salidaSistema.textContent = "Aún no se ha ejecutado ninguna prueba.";
  elementos.salidaSistema.className = "salida";
  elementos.interpretacion.textContent = "Pendiente por analizar.";
  elementos.validacionObjetivo.textContent = "Pendiente por validar.";
  elementos.tablaPruebas.innerHTML = '<tr><td colspan="6">Sin pruebas ejecutadas.</td></tr>';
}

document.addEventListener("DOMContentLoaded", () => {
  elementos = {
    dia: document.getElementById("dia"),
    leche: document.getElementById("leche"),
    maiz: document.getElementById("maiz"),
    responsable: document.getElementById("responsable"),
    salidaSistema: document.getElementById("salidaSistema"),
    interpretacion: document.getElementById("interpretacion"),
    validacionObjetivo: document.getElementById("validacionObjetivo"),
    tablaPruebas: document.getElementById("tablaPruebas"),
    btnValidar: document.getElementById("btnValidar"),
    btnCasos: document.getElementById("btnCasos"),
    btnLimpiar: document.getElementById("btnLimpiar")
  };

  // Comprobar que los elementos existen antes de usar
  if (!elementos.salidaSistema || !elementos.btnValidar) {
    console.warn("Inicialización parcial: algunos elementos del DOM no se encontraron.");
    return;
  }

  elementos.btnValidar.addEventListener("click", validarFormulario);
  elementos.btnCasos.addEventListener("click", ejecutarCasosPrueba);
  elementos.btnLimpiar.addEventListener("click", limpiar);

  // Estado inicial
  limpiar();

  console.info("Validador de Salidas Rurales iniciado.");
});
