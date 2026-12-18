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

    buscar(condicion){
        let actual = this.cabeza
        while (actual !== null){
            if(condicion(actual.dato)) return actual.dato
            actual = actual.siguiente;
        }
        return null;
    }

    insertarDespuesDe(condicion, dato){
        let actual = this.cabeza
        while (actual !== null){
            if(condicion(actual.dato)){
                const newNodo = new Nodo(dato)
                if(actual === this.cola){
                    this.cola = newNodo
                }
                newNodo.siguiente = actual.siguiente
                actual.siguiente = newNodo
                this.tamanio++
                return true
            }
            actual = actual.siguiente
        }
        return false;
    }

    eliminar(condicion){
        let actual = this.cabeza;
        let anterior = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const datoAEliminar = actual.dato
                if (anterior === null){
                    this.cabeza = actual.siguiente
                }else{
                    anterior.siguiente = actual.siguiente
                }
                if (actual === this.cola) {
                    this.cola = anterior 
                }
                this.tamanio --
                return datoAEliminar
            }else{
                anterior = actual
                actual = actual.siguiente
            }
        }
        return null;
    }

    tamanioRecursivo(){
        function contar(nodo){
            if (nodo === null){
                return 0
            }
            return 1 + contar(nodo.siguiente)
        }
        return contar(this.cabeza)
    }

    costoTotalRecursivo(){
        function sumar(nodo){
            if (nodo === null){
                return 0
            }
            return nodo.dato.costo + sumar(nodo.siguiente)
        }
        return sumar(this.cabeza)
    }

    buscarRecursivo(condicion){
        function buscarNodo(nodo){
            if (nodo === null){
                return null
            }
            if (condicion(nodo.dato)){
                return nodo.dato
            }
            return buscarNodo(nodo.siguiente)
        }
        return buscarNodo(this.cabeza)
    }

    imprimirAlReves(){
        function imprimir(nodo){
            if (nodo === null){
                return
            }
            imprimir(nodo.siguiente)
            console.log(nodo.dato)
        }
        imprimir(this.cabeza)
    }
}

module.exports = {
    ListaEnlazada
}

