# Patitas Motor

## Diagrama de nodos y flechas

### Recorrido normal

```
           Nodo 1           Nodo 2          Nodo 3
Cabeza -> vacunaciòn -> control de peso -> limpieza dental -> null
``` 

### Dato perdido 

```
            Nodo 1      
Cabeza -> vacunaciòn ->  null
``` 

El recorrido se salta al tercer nudo, y el Nodo 2, no se elimina pero si se pierde su referencia y ya no se puede acceder a ella, por que queda desconectada de la lista


## Mini reto 2 - El historial clinico como lista enlazada 

### Lista Vacia

Antes:
```
|head| ->  null 
```

Despues:

```
head ->  N  * -> null
``` 

El resultado es el mismo ya que la lista estaba vacia 


### Lista con un nodo 

Antes:

```
head -> A | º-> null
``` 

Despues:

Al incio

```
head -> N -> A -> null
```

Al final

```
head -> A -> N -> null
```

### Lista con varios nodos

Antes: 

```
head -> A -> B -> C -> null
``` 

Despues:

Al inicio

```
head -> N -> A -> B -> C -> null
```

Al final

```
head -> A -> B -> C -> N -> null
```

### Tabla de complejidad de cada metodo

|Método|	Complejidad	|Por qué|
|------|------|-----|
|agregarAlFinal |	O(1)	|usa cola, no recorre
|agregarAlInicio|	O(1)	|usa cabeza, no recorre
|recorrer	|O(n)	|visita los n nodos
|aArreglo	|O(n)	|se apoya en recorrer
|estaVacia	|O(1)	|compara un número guardado
|obtenerTamanio	|O(1)|	devuelve un número guardado

## Mini reto 3 - Corregir el historial sin romper la cadena
|nodo|cabeza	|cola|	tamanio|	Devuelve|
|-----|----|-----|------|-----|
|A→B→C eliminar cabeza 'A'| B	|C	|2	|"A"
|A→B→C eliminar un nodo intermedio 'B'| A	| C |2	|"B"
|A→B→C eliminar cola 'C'| A	|B	|2 |	"C"

### Tabla complejidad metodos

|metodo | Peor Caso | Por que ?|
|------|------|-----|
|buscar| O(n) | Recorre toda la lista en busca del nodo, si no lo encuentra; null|
|insertarDespuesDe | O(n) | Busca el nodo y lo inserta depues de él|
|eliminar| O(n) | Recorre todo la lista en busca del nodo con la condicion, si no, null

- **Complejidad:** peor caso O(n) (el nodo está al final o no existe). Eliminar la cabeza es O(1), porque cae en la primera vuelta.

### Por que es necesario recorrer toda la loista para eliminar la cola ? 

Por que en una lista simplemente enlaza solo se conoce su siguiente, nunca al anterior,
la unica manera de llegar es ir de uno en uno, elemento por elemento.

## Mini reto 4 - Patitas v0.1: historiales completos

### Tabla comparativa ListaEnlazada vs Arreglo

|operación| ListaEnlazada | Arreglo|
|--------|-------|------|
|Agregar al Final| O(1) | O(1)|
|Agregar al inicio| O(1) | O(n) |
|acceder a la atencion numero k | O(n) | O(1)|
|Buscar| O(n) | O(n) |
|Eliminar la primera| O(1) | O(n)|


- La lista enlazada gana en Operaciones diarias de una clinica veteriana, y puede ser optimo ya que parte de los extremos y un array
	de posiciones

- El arreglo me srive cuando necesito un dato puntual y debo recurrir a él

## Mini reto 5 - La sala de espera: una cola de turnos

### Diagrama de la cola (`frente` y `final`)

- Después de encolar a Lola, Toby y Mia:

frente -> [Lola] -> [Toby] -> [Mia] -> null
^
final

- Después de desencolar una vez (sale Lola):

### Comparación de rendimiento con 100.000 turnos

Ejecución de `node pruebas/cola.js`:

| Implementación | Operación | Tiempo medido |
|---|---|---|
| `Cola` (nodos) | Encolar + desencolar 100.000 turnos | `95.072ms` |
| `Arreglo` (`push` + `shift`) | Encolar + desencolar 100.000 turnos | `3.703s` |

### Complejidad de cada operación

| Operación | `Cola` (nodos) | `Arreglo` (`push` / `shift`) | Justificación |
|---|---|---|---|
| Encolar / `push` | O(1) | O(1) amortizado | `Cola` solo enlaza un nuevo nodo al final usando la referencia `final`. `push` agrega al final del arreglo. |
| Desencolar / `shift` | O(1) | O(n) | `Cola` solo mueve `frente` a `frente.siguiente` sin recorrer ni desplazar elementos. `shift` elimina el índice `0` y debe mover todos los elementos restantes una posición hacia la izquierda. |
| Ver frente / `[0]` | O(1) | O(1) | Ambos acceden directamente al primer elemento sin recorrer. |
| Está vacía | O(1) | O(1) | Comparan un contador o `length` con `0`. |
| Tamaño | O(1) | O(1) | Devuelven directamente el contador guardado (`cantidad` o `length`). |

### Explicación de la diferencia

Al desencolar 100.000 elementos, la `Cola` basada en nodos ejecuta cada salida en tiempo constante O(1), por lo que el total es proporcional a `n`. En cambio, `shift()` en un arreglo reindexa y desplaza los elementos restantes en cada llamada (O(n) por operación), lo que convierte `n` eliminaciones al inicio en un costo total cuadrático O(n²). Por eso la `Cola` fue aproximadamente 39 veces más rápida en la prueba

## Mini reto 6 - Urgencias primero

### Cálculo manual antes de programar la simulación

Cada atención dura 20 minutos y solo hay un consultorio. Solo se puede atender a quien ya llegó y las urgencias tienen prioridad sobre las consultas generales.

| Orden | Mascota | Tipo | Llegada | Inicio de atención | Fin de atención | Espera (min) |
|---|---|---|---|---|---|---|
| 1 | Toby | General | 8:00 | 8:00 | 8:20 | 0 |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 8:40 | 10 |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 9:00 | 15 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 9:20 | 0 |
| 5 | Max | General | 8:05 | 9:20 | 9:40 | 75 |
| 6 | Simón | General | 8:20 | 9:40 | 10:00 | 80 |
| 7 | Nala | General | 8:40 | 10:00 | 10:20 | 80 |

Promedios manuales:
- Urgencias: (10 + 15 + 0) / 3 = **8.33 min**
- Generales: (0 + 75 + 80 + 80) / 4 = **58.75 min**

### Comparación con el resultado de `node src/simulacion.js`

El orden de atención, las horas de inicio, los minutos de espera y los promedios (`8.33 min` para urgencias y `58.75 min` para generales) coinciden exactamente con el cálculo manual. No se presentaron discrepancias ni errores que corregir.

## Mini reto 7 - Deshacer y rehacer: la pila

### Decisión de implementación para `Pila`

Se construyó `Pila` usando **nodos** (reutilizando la clase `Nodo` del proyecto):
- Todas las operaciones (`apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio`) son **O(1) estricto** en el peor caso, porque solo manipulan la referencia `tope` y el contador `cantidad`.
- Un arreglo también permite `push`/`pop` en O(1) amortizado, pero internamente puede redimensionar memoria al crecer; con nodos se mantiene consistencia con `ListaEnlazada` y `Cola`.

### Traza de la secuencia de 8 pasos

Las pilas se muestran de `tope -> base`.

| Paso | Acción | Historial de Lola | `pilaDeshacer` | `pilaRehacer` |
|---|---|---|---|---|
| 1 | `agregar A` | `[A]` | `[agregar A]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[agregar B, agregar A]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[eliminar A, agregar B, agregar A]` | `[]` |
| 4 | `deshacer` | `[A, B]` | `[agregar B, agregar A]` | `[eliminar A]` |
| 5 | `deshacer` | `[A]` | `[agregar A]` | `[agregar B, eliminar A]` |
| 6 | `rehacer` | `[A, B]` | `[agregar B, agregar A]` | `[eliminar A]` |
| 7 | `agregar C` | `[A, B, C]` | `[agregar C, agregar B, agregar A]` | `[]` |
| 8 | `rehacer` | `[A, B, C]` | `[agregar C, agregar B, agregar A]` | `[]` |

Verificación:
- Al deshacer `eliminar A` (paso 4), `A` regresa al inicio del historial conservando el orden `[A, B]`.
- Al ejecutar `agregar C` (paso 7), `pilaRehacer` se vacía.
- El último `rehacer` (paso 8) devuelve `null` y no modifica el historial.
- Llamar `deshacer()` o `rehacer()` con la pila vacía devuelve `null` sin errores.

## Mini reto 8 - Patitas v0.2: la recepción completa

### Tabla de estructuras del motor Patitas v0.2

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| `Nodo` | Secuencial (enlace simple) | Unidad básica reutilizada por `ListaEnlazada`, `Cola` y `Pila` | Crear/enlazar: O(1) |
| `ListaEnlazada` | Secuencial | Guardar y consultar el historial clínico de cada mascota | `agregarAlInicio`, `agregarAlFinal`, `estaVacia`, `obtenerTamanio`: O(1); `recorrer`, `aArreglo`, `buscar`, `insertarDespuesDe`, `eliminar`: O(n) |
| `RegistroClinico` (`Map`) | Clave-valor | Indexar la `ListaEnlazada` de historial por nombre de mascota | `get` / `has` / `set` en el mapa: O(1) promedio; `registrarAtencion`: O(1) |
| `Cola` | FIFO | Gestionar turnos de espera respetando el orden de llegada | `encolar`, `desencolar`, `verFrente`, `estaVacia`, `tamanio`: O(1) |
| `Recepcion` (dos colas) | FIFO con prioridad | Atender primero `urgencias` y luego `generales` | `registrarLlegada`, `llamarSiguiente`, `hayEspera`: O(1) |
| `Pila` | LIFO | Almacenar historial de acciones para deshacer y rehacer | `apilar`, `desapilar`, `verTope`, `estaVacia`, `tamanio`: O(1) |
| `Editor` (dos pilas) | LIFO | Envolver `RegistroClinico` con `agregar`, `eliminar`, `deshacer` y `rehacer` | `agregar`: O(1); `eliminar`: O(n); `deshacer` / `rehacer`: O(1) o O(n) si requiere buscar en la lista |

## Mini reto 9 - El catálogo de servicios anidado

### Diseño de las funciones recursivas

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios(categoria)` | Implícito: si `categoria.subcategorias` está vacío, no entra al `for...of` y devuelve `categoria.servicios.length`. | Llama a `contarServicios(subcategoria)` por cada elemento en `categoria.subcategorias`. | Suma al `total` local el resultado retornado por cada llamada recursiva. |
| `listarCatalogo(categoria, nivel)` | Implícito: si `categoria.subcategorias` está vacío, no hace más llamadas recursivas después de imprimir la categoría y sus servicios. | Llama a `listarCatalogo(subcategoria, nivel + 1)` por cada subcategoría. | No devuelve valor; acumula el efecto en consola aumentando la sangría (`"  ".repeat(nivel)`). |
| `profundidad(categoria)` | Implícito: si `categoria.subcategorias` está vacío, `maxSub` queda en `0` y devuelve `1`. | Llama a `profundidad(subcategoria)` por cada subcategoría. | Toma el máximo `maxSub` entre las subcategorías y devuelve `1 + maxSub`. |

### Verificación al agregar "Oftalmología" dentro de "Especializada"

Sin modificar ninguna de las tres funciones:
- Original: `contarServicios(catalogo)` = **9**, `profundidad(catalogo)` = **3**.
- Con "Oftalmología" (1 servicio nuevo): `contarServicios(catalogo)` = **10**, `profundidad(catalogo)` = **4**.

### Traza de la pila de llamadas de `contarServicios` sobre "Cirugías"

1. **Entra** `contarServicios("Cirugías")`:
   - `total = 0` (`Cirugías` no tiene servicios directos).
   - Pila: `[Cirugías]`
2. **Entra** `contarServicios("Esterilización")`:
   - `total = 2` (`Gata`, `Perra`).
   - `subcategorias` está vacío (caso base implícito).
   - Pila: `[Cirugías, Esterilización]`
3. **Sale** `contarServicios("Esterilización")` -> devuelve `2`.
   - En `Cirugías`: `total = 0 + 2 = 2`.
   - Pila: `[Cirugías]`
4. **Entra** `contarServicios("Limpieza dental")`:
   - `total = 1` (`Con anestesia`).
   - `subcategorias` está vacío (caso base implícito).
   - Pila: `[Cirugías, Limpieza dental]`
5. **Sale** `contarServicios("Limpieza dental")` -> devuelve `1`.
   - En `Cirugías`: `total = 2 + 1 = 3`.
   - Pila: `[Cirugías]`
6. **Sale** `contarServicios("Cirugías")` -> devuelve `3`.
   - Pila: `[]`

## Mini reto 10 - Buscar en profundidad: rutas y paquetes

### Error del descuento aplicado en cada llamada recursiva

Si en lugar de separar la suma recursiva (`sumarServicios`) del descuento (`precioPaquete`) se multiplicara por `0.9` en cada llamada recursiva, el descuento se aplicaría varias veces sobre los mismos servicios (una vez por cada nivel de profundidad).

Con la categoría **Cirugías**:

- Suma real de servicios:
  - Esterilización: `280.000 + 350.000 = 630.000`
  - Limpieza dental: `150.000`
  - Total sin descuento: **`780.000`**
- **Cálculo correcto (descuento una sola vez al final):**
  - `780.000 * 0.9 =` **`702.000`** (descuento efectivo del 10 %, ahorro de `78.000`).
- **Cálculo incorrecto (descuento en cada nivel recursivo):**
  - Subcategoría Esterilización: `630.000 * 0.9 = 567.000`
  - Subcategoría Limpieza dental: `150.000 * 0.9 = 135.000`
  - Categoría Cirugías: `(567.000 + 135.000) * 0.9 = 702.000 * 0.9 =` **`631.800`**
  - El descuento efectivo termina siendo del **19 %** (`1 - 0.9 * 0.9 = 0.19`), cobrando **`70.200`** menos de lo debido.

Por eso se separa `sumarServicios(categoria)` (que solo suma precios) de `precioPaquete(categoria)` (que aplica `total * 0.9` una única vez).

## Mini reto 11 - El historial, de forma recursiva

### Por qué `imprimirAlReves()` funciona sin arreglos ni pilas explícitas

En `imprimirAlReves()`, primero se hace la llamada recursiva `imprimir(nodo.siguiente)` y después se ejecuta `console.log(nodo.dato)`. Cada llamada queda pausada en la **pila de llamadas (LIFO)** de JavaScript esperando a que termine la siguiente. Cuando llega al caso base (`nodo === null`), las llamadas se van cerrando en orden inverso, imprimiendo primero el último nodo y al final la cabeza.

### Prueba de desbordamiento con 100.000 nodos

Al ejecutar `tamanioRecursivo()` sobre una `ListaEnlazada` con 100.000 nodos se obtiene:

| Operación | Tiempo (iterativa) | Memoria (iterativa) | Tiempo (recursiva) | Memoria (recursiva) |
|---|---|---|---|---|
| Tamaño (`obtenerTamanio` vs `tamanioRecursivo`) | O(1) | O(1) | O(n) | O(n) |
| Costo total (`recorrer` vs `costoTotalRecursivo`) | O(n) | O(1) | O(n) | O(n) |
| Buscar (`buscar` vs `buscarRecursivo`) | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés (`imprimirAlReves`) | O(n) | O(n) (requiere arreglo/pila auxiliar) | O(n) | O(n) (pila de llamadas) |

Decisión final para el motor

- **Tamaño:** queda oficial la versión iterativa (obtenerTamanio()), porque devuelve el contador guardado en O(1) de tiempo y memoria.

- **Costo total:** queda oficial la versión iterativa con recorrer(), porque evita el riesgo de desbordamiento de pila y usa memoria O(1).

- **Buscar:** queda oficial la versión iterativa (buscar()), porque recorre en el mismo tiempo O(n) usando memoria O(1) y soporta listas grandes sin errores.

- **Imprimir al revés:** se mantiene imprimirAlReves() solo para historiales cortos por su simplicidad; si en el futuro los historiales crecieran a decenas de miles de registros, convendría reemplazarla por una versión iterativa con una Pila explícita en heap.

## Mini reto 12 - Patitas v1.0: lanzamiento

### Resumen de los 12 MiniRetos

| MiniReto | Qué se construyó | Estructura / técnica elegida | Por qué |
|---|---|---|---|
| 1 | `Nodo` y prueba de enlaces | Nodo simplemente enlazado | Base ligera para construir estructuras dinámicas sin tamaños fijos. |
| 2 | `ListaEnlazada` con inserción y recorrido | Lista enlazada con `cabeza` y `cola` | Insertar al inicio y al final en O(1) para historiales crecientes. |
| 3 | `buscar`, `insertarDespuesDe`, `eliminar` | Lista enlazada secuencial | Permite corregir y consultar historiales manteniendo los enlaces válidos. |
| 4 | `RegistroClinico` y `reporte.js` (v0.1) | `Map` + `ListaEnlazada` | Acceso rápido O(1) por mascota y crecimiento flexible de su historial. |
| 5 | `Cola` FIFO y benchmark de 100.000 turnos | Cola basada en nodos (`frente` y `final`) | Evita el O(n) de `Array.prototype.shift` logrando encolar y desencolar en O(1). |
| 6 | `Recepcion` con urgencias y simulación | Dos instancias de `Cola` | Garantiza prioridad de urgencias respetando orden FIFO dentro de cada tipo. |
| 7 | `Pila` LIFO y `Editor` con deshacer/rehacer | Dos instancias de `Pila` con nodos | El comportamiento LIFO modela exactamente la reversión y reaplicación de acciones en O(1). |
| 8 | Simulación integrada y validación de sala vacía (v0.2) | Integración de `Recepcion`, `Editor`, `Cola`, `Pila` y `ListaEnlazada` | Permite operar el flujo completo de una mañana clínica de forma segura. |
| 9 | `catalogo.js` con conteo, listado y profundidad | Árbol de objetos + recursión | Maneja jerarquías anidadas de cualquier profundidad sin ciclos fijos. |
| 10 | `busquedaCatalogo.js` (búsqueda, rutas, paquetes y rango) | Recursión con retorno temprano y función auxiliar | Detiene la búsqueda al hallar el servicio y aplica el 10 % de descuento una sola vez al final. |
| 11 | Métodos recursivos en `ListaEnlazada` y prueba de stack overflow | Recursión sobre nodos vs iteración | Demostró el costo O(n) en la pila de llamadas y permitió mantener las versiones iterativas O(1) en memoria como oficiales. |
| 12 | `demo.js`, `pruebas/todo.js`, reorganización en `src/estructuras` y `src/dominio`, README v1.0 | Modularización + suite automatizada OK/FALLA | Deja el motor Patitas v1.0 listo para presentación, clonado y ejecución desde cero. |