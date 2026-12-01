const {Nodo} = require ('./Nodo.js');

class ListaEnlazada {
    constructor(){
        this.cabeza = null
        this.cola = null
        this.tamanio = 0
    }

    agregarAlFinal(dato){
        const newNodo = new Nodo(dato)
        if (!this.cabeza) {
            this.cabeza = newNodo
            this.cola = newNodo
            this.tamanio++
        }else{
            this.cola.siguiente = newNodo
            this.cola = newNodo
            this.tamanio++
        }
    }
    agregarAlInicio(dato){
        const newNodo  = new Nodo(dato)
        newNodo.siguiente = this.cabeza
        this.cabeza = newNodo
        if(!this.cola){
            this.cola = newNodo
        }
        this.tamanio++
    }

    recorrer(callback){
        let actual = this.cabeza
        while (actual !== null) {
            callback(actual.dato)
            actual = actual.siguiente
        }
    }

    aArreglo(){
        const resultado = [];
        this.recorrer((dato) => {
            resultado.push(dato)
        })
        return resultado
    }

    estaVacia(){
       return this.tamanio === 0 
    }

    obtenerTamanio(){
        return this.tamanio
    }

}

module.exports = {
    ListaEnlazada
}