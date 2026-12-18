const {ListaEnlazada} = require('../src/estructuras/ListaEnlazada.js');

const listaVacia = new ListaEnlazada();
const unicoNodo = new ListaEnlazada();
const eliminarCabeza = new ListaEnlazada();
const eliminarCola = new ListaEnlazada()
const eliminarInexistente = new ListaEnlazada();
const insertarDespuesDeCola = new ListaEnlazada()
const retornoListaVacia = listaVacia.eliminar(a => a === "A")
unicoNodo.agregarAlInicio("A")
eliminarCabeza.agregarAlInicio("A")
eliminarCabeza.agregarAlInicio("B")
eliminarCabeza.agregarAlInicio("C")

eliminarCola.agregarAlInicio("A")
eliminarCola.agregarAlInicio("B")
eliminarCola.agregarAlInicio("C")

eliminarInexistente.agregarAlInicio("A")
eliminarInexistente.agregarAlInicio("B")
eliminarInexistente.agregarAlInicio("C")

insertarDespuesDeCola.agregarAlInicio("A")
insertarDespuesDeCola.agregarAlInicio("B")
insertarDespuesDeCola.agregarAlInicio("C")


const retornoUnico = unicoNodo.eliminar(a => a === "A")
const retornoEliminarCabeza = eliminarCabeza.eliminar(a => a === "C")
const retornoEliminarCola = eliminarCola.eliminar(a => a === "A") 
const retornoInexistente = eliminarInexistente.eliminar(a => a === "N")
const retornoInsertarDespuesDe = insertarDespuesDeCola.insertarDespuesDe(a => a === "A", "Z")
function mostrarBordes(lista, titulo, retorno, esperado) {
    console.log(`${titulo} |-> retorno -> esperado: ${esperado.retorno} | obtenido: ${retorno}`)
    console.log(`Tamanio: ${lista.tamanio} cabeza: ${lista.cabeza ? lista.cabeza.dato : null} cola: ${lista.cola ? lista.cola.dato : null} siguiente cola: ${lista.cola?.siguiente?.dato ?? null} siguiente cabeza: ${lista.cabeza?.siguiente?.dato ?? null} `)
    console.log(esperado.retorno === retorno ? 'OK' : 'Falla')
}

mostrarBordes(listaVacia, "Lista Vacia + eliminar", retornoListaVacia ,{
    retorno: null
})
mostrarBordes(unicoNodo, "Lista con un unico nodo", retornoUnico, {
    retorno: "A"
})
mostrarBordes(eliminarCabeza, "Lista con nodos + eliminar cabeza", retornoEliminarCabeza, {
    retorno: "C"
})
mostrarBordes(eliminarCola, "Lista con nudos + eliminar cola", retornoEliminarCola, {
    retorno: "A"
})
mostrarBordes(eliminarInexistente, "Lista con nodo + eliminar algo que no existe", retornoInexistente, {
    retorno: null
})
mostrarBordes(insertarDespuesDeCola, "Lista con nodo + insertar depues de cola" , retornoInsertarDespuesDe, {
    retorno: true
})