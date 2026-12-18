const {ListaEnlazada} = require('../estructuras/ListaEnlazada')

class RegistroClinico {
    constructor(){
        this.historialPorMascota = new Map()
    }

    registrarAtencion(mascota, atencion){
        if(!this.historialPorMascota.has(mascota)){
            this.historialPorMascota.set(mascota, new ListaEnlazada())
        }
        const lista = this.historialPorMascota.get(mascota)
        lista.agregarAlFinal(atencion)
    }
}

module.exports = {
    RegistroClinico
}