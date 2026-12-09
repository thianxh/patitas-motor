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