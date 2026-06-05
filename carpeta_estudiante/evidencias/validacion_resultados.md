# Validación de resultados y salidas

## Objetivo del sistema

Validar registros de producción rural y mostrar una salida clara de error, advertencia o éxito.

---

## Actividad A: observación inicial

Al ejecutar la primera prueba manual con:
- Día: Lunes
- Leche: 10
- Maíz: 20
- Responsable: Ana

El sistema mostró un mensaje de éxito con el resultado:
“Éxito: registro válido. Total reportado = 10 litros de leche + 20 kg de maíz = 30.”

La salida es clara y el cálculo del total tiene sentido porque suma correctamente la producción de leche y maíz.

---

## Actividad B: ejecución de casos de prueba

| Nº | Datos ingresados | Resultado esperado | Resultado obtenido | ¿Cumple? | Interpretación |
|---|---|---|---|---|---|
| 1 | Lunes, leche 10, maíz 20, Ana | Éxito | Éxito | Sí | Registro válido y total correcto. |
| 2 | Día vacío, leche 10, maíz 20, Ana | Error | Error | Sí | Faltó el campo Día, el sistema rechazó el registro. |
| 3 | Martes, leche abc, maíz 20, Luis | Error | Error | Sí | La leche no es número válido, el sistema detectó el error. |
| 4 | Miércoles, leche -5, maíz 15, Marta | Error | Error | Sí | No se permiten cantidades negativas, se muestra error. |
| 5 | Jueves, leche 0, maíz 12, Pedro | Advertencia | Advertencia | Sí | Una cantidad es cero, el sistema advierte revisar el dato. |
| 6 | Viernes, leche 3, maíz 8, Sofía | Advertencia | Advertencia | Sí | La producción es baja, se muestra advertencia. |
| 7 | Sábado, leche 99999, maíz 2000, Elena | Advertencia | Advertencia | Sí | Las cantidades son muy altas, el sistema advierte posible error. |

---

## Actividad C: mejora del código

Se mejoró el código en `js/app.js` dentro de estas funciones:

- `procesarRegistro(datos)`:
  - convierte los valores de `leche` y `maiz` a números.
  - rechaza campos obligatorios vacíos.
  - detecta datos no numéricos y cantidades negativas.
  - muestra advertencias cuando un valor es cero, demasiado bajo o demasiado alto.
  - genera mensajes claros según el tipo de salida.

- `interpretarMensaje(resultado)`:
  - convierte el tipo de salida en una explicación legible de error, advertencia o éxito.

- `validarObjetivo(resultado, esperadoTipo)`:
  - compara el tipo obtenido con el tipo esperado.
  - indica si cada caso cumple o no cumple el objetivo funcional.

---

## Mensajes interpretados

1. Mensaje:
   - “Éxito: registro válido. Total reportado = 10 litros de leche + 20 kg de maíz = 30.”
   - Interpretación: el sistema aprobó los datos y confirmó que la suma total es correcta.

2. Mensaje:
   - “Error: La cantidad de leche debe ser un número válido.”
   - Interpretación: el sistema detectó que el campo numérico no contiene un valor válido y detuvo el registro.

---

## Conclusión

El sistema ahora cumple el objetivo funcional. Rechaza entradas incompletas o erróneas con mensajes de error claros, advierte valores inusuales y confirma cuando el registro es correcto. Esto mejora la observación de resultados y hace más fácil validar si los datos cumplen las reglas del sistema.

**Resumen organizado**

- **¿Cumple el objetivo?** Sí. El sistema valida entradas, detecta errores (campos vacíos, no numéricos, negativos) y genera advertencias para valores atípicos.
- **Evidencia:** Prueba manual (Lunes, 10, 20, Ana) y los 7 casos de prueba automatizados muestran los resultados esperados; además se adjuntaron capturas en la sección de evidencias.
- **Mejora aplicada:** En `js/app.js` se actualizó `procesarRegistro` (conversión a número, validaciones y advertencias), `interpretarMensaje` (mensajes legibles) y `validarObjetivo` (comparación esperado vs obtenido).
- **Próximos pasos recomendados:** Mostrar errores en líneas separadas para mayor claridad, añadir pruebas unitarias y documentar los umbrales usados para advertencias.

---

## Evidencias (capturas)

Se adjuntan las capturas de pantalla tomadas durante las pruebas en la interfaz:

- [Captura 2026-06-05 083555](carpeta_estudiante/Captura%20de%20pantalla%202026-06-05%20083555.png)
- [Captura 2026-06-05 083616](carpeta_estudiante/Captura%20de%20pantalla%202026-06-05%20083616.png)
- [Captura 2026-06-05 084002](carpeta_estudiante/Captura%20de%20pantalla%202026-06-05%20084002.png)

Puedes abrir estas imágenes dentro de la carpeta `carpeta_estudiante` para comprobar visualmente las salidas mostradas.

### Captura: Salida principal (caso manual)

![Salida manual](../Captura%20de%20pantalla%202026-06-05%20083555.png)

### Captura: Tabla de casos de prueba (parcial)

![Tabla casos](../Captura%20de%20pantalla%202026-06-05%20083616.png)

### Captura: Mensaje de advertencia (ejemplo)

![Advertencia](../Captura%20de%20pantalla%202026-06-05%20084002.png)
