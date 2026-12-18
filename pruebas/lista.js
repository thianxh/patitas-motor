const {ListaEnlazada} = require('../src/estructuras/ListaEnlazada.js')

function mostrar(lista, tipoVerificacion, esperado){

    console.log(`Caso ${tipoVerificacion}`)
    console.log("\nagregar -> esperado:", esperado.arreglo, "| obtenido:", JSON.stringify(lista.aArreglo()) ===  JSON.stringify(esperado.arreglo) ? `OK -> ${lista.aArreglo()}` : 'Falla')
    console.log("tamanio -> esperado:", esperado.tamanio, "| obtenido:", lista.tamanio)
    console.log(esperado.tamanio === lista.tamanio ? 'OK' : 'Falla')
    console.log("cabeza -> esperado:", esperado.cabeza, "| obtenido:", lista.cabeza.dato)
    console.log(esperado.cabeza === lista.cabeza.dato ? 'OK' : 'Falla')
    console.log("cola -> esperado:", esperado.cola, "| obtenido:", lista.cola.dato)
    console.log(esperado.cola === lista.cola.dato ? 'OK' : 'Falla')
    console.log("\n----------------------")
}

const lista1 = new ListaEnlazada()
const lista2 = new ListaEnlazada()
const lista3 = new ListaEnlazada()
const lista4 = new ListaEnlazada()
const lista5 =  new ListaEnlazada()
const lista6 = new ListaEnlazada()
lista1.agregarAlFinal("A")
lista2.agregarAlInicio("A")
lista3.agregarAlInicio("B")
lista4.agregarAlInicio("A")
lista5.agregarAlInicio("A")
lista5.agregarAlInicio("B")
lista5.agregarAlInicio("C")
lista6.agregarAlInicio("A")
lista6.agregarAlInicio("B")
lista6.agregarAlInicio("C")
mostrar(lista1, "Vacia + Agregar al final('A')", {
    arreglo: ["A"],
    tamanio: 1,
    cabeza: "A",
    cola: "A"
})
mostrar(lista2, "Vacia + Agregar al inicio('A')", {
    arreglo: ["A"],
    tamanio: 1,
    cabeza: "A",
    cola: "A"
})
lista3.agregarAlFinal("A")
mostrar(lista3, "Lista con nodo + Agregar Al final('A')", {
    arreglo: ["B", "A"],
    tamanio: 2,
    cabeza: "B",
    cola: "A"
})
lista4.agregarAlInicio("C")
mostrar(lista4, "Lista con nodo + Agregar Al Inicio('C')", {
    arreglo: ["C", "A"],
    tamanio: 2,
    cabeza: "C",
    cola: "A"
})
lista5.agregarAlInicio("N")
mostrar(lista5, "Lista con varios nodos + Agregar Al Inicio('N')", {
    arreglo: ["N", "C", "B", "A"],
    tamanio: 4,
    cabeza: "N",
    cola: "A"
})
lista6.agregarAlFinal("N")
mostrar(lista6, "Lista con varios nodos + Agregar Al Final('N')", {
    arreglo: ["C", "B", "A", "N"],
    tamanio: 4,
    cabeza: "C",
    cola: "N"
})


