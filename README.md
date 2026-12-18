# Patitas Motor v1.0

Motor de gestión clínica veterinaria implementado en JavaScript (Node.js) sin dependencias externas. Integra historiales clínicos, recepción con prioridad de urgencias, sistema de deshacer/rehacer y catálogo jerárquico de servicios con búsquedas y paquetes recursivos.

## Requisitos

- Node.js LTS (probado con Node 18+). No requiere `npm install`.

## Organización del proyecto

```text
demo.js
bitacora.md
src/
  estructuras/
    Nodo.js
    ListaEnlazada.js
    Cola.js
    Pila.js
  dominio/
    RegistroClinico.js
    Recepcion.js
    Editor.js
    catalogo.js
    busquedaCatalogo.js
  reporte.js
  simulacion.js
pruebas/
  todo.js
  nodos.js
  lista.js
  borde.js
  cola.js
  editor.js
  busquedaCatalogo.js
  recursividadLista.js