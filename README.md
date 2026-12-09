# Patitas Motor
Esmotor de historial de una clínica veterinaria que guarda las atenciones de cada mascota y genera un reporte.

## Requisitos

- Node.js versión LTS (probado con Node 26). No hace falta `npm install`.


## Cómo ejecutarlo
Desde la carpeta del proyecto:

```bash
# Ejecución de casos borde:
node pruebas/borde.js

# Ejecución de metodos de la clase listaEnlazada:
node pruebas/lista.js
node pruebas/nodos.js

#otro

#Me muestra el reporte del historial por cada mascota
node src/reporte.js 
```

## Estructuras
- Nodo: un constructor con su dato y su enlaze a el siguiente
- ListaEnlazada: un constructor con cabeza, cola y tamanio 
- RegistroClinico: un constructor con un map, de clave y valor por mascota