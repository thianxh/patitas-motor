const { Pila } = require('../estructuras/Pila.js');
const { RegistroClinico } = require('./RegistroClinico.js');

class Editor {
    constructor(registro) {
        this.registro = registro || new RegistroClinico();
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.pilaDeshacer.apilar({
            tipo: 'agregar',
            mascota,
            atencion
        });
        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion) {
        const lista = this.registro.historialPorMascota.get(mascota);
        if (!lista) {
            return null;
        }

        let actual = lista.cabeza;
        let anterior = null;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                break;
            }
            anterior = actual;
            actual = actual.siguiente;
        }

        if (!actual) {
            return null;
        }

        const datoAnterior = anterior ? anterior.dato : null;
        const eliminado = lista.eliminar(condicion);

        this.pilaDeshacer.apilar({
            tipo: 'eliminar',
            mascota,
            atencion: eliminado,
            anterior: datoAnterior
        });
        this.pilaRehacer = new Pila();
        return eliminado;
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (!accion) {
            return null;
        }

        const lista = this.registro.historialPorMascota.get(accion.mascota);
        if (accion.tipo === 'agregar') {
            if (lista) {
                lista.eliminar(item => item === accion.atencion);
            }
        } else if (accion.tipo === 'eliminar') {
            if (lista) {
                if (accion.anterior === null) {
                    lista.agregarAlInicio(accion.atencion);
                } else {
                    lista.insertarDespuesDe(item => item === accion.anterior, accion.atencion);
                }
            }
        }

        this.pilaRehacer.apilar(accion);
        return accion;
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (!accion) {
            return null;
        }

        const lista = this.registro.historialPorMascota.get(accion.mascota);
        if (accion.tipo === 'agregar') {
            this.registro.registrarAtencion(accion.mascota, accion.atencion);
        } else if (accion.tipo === 'eliminar') {
            if (lista) {
                lista.eliminar(item => item === accion.atencion);
            }
        }

        this.pilaDeshacer.apilar(accion);
        return accion;
    }
}

module.exports = {
    Editor
};