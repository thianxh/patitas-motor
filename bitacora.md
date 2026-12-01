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



