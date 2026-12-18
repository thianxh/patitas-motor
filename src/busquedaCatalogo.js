function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }
    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }
    return null;
}

function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }
    for (const subcategoria of categoria.subcategorias) {
        const rutaSub = rutaDeServicio(subcategoria, nombre);
        if (rutaSub !== null) {
            return [categoria.nombre, ...rutaSub];
        }
    }
    return null;
}

function sumarServicios(categoria) {
    let total = 0;
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }
    for (const subcategoria of categoria.subcategorias) {
        total += sumarServicios(subcategoria);
    }
    return total;
}

function precioPaquete(categoria) {
    const total = sumarServicios(categoria);
    return total * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    const resultado = [];
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            resultado.push(servicio);
        }
    }
    for (const subcategoria of categoria.subcategorias) {
        const enSub = serviciosEnRango(subcategoria, min, max);
        for (const s of enSub) {
            resultado.push(s);
        }
    }
    return resultado;
}

module.exports = {
    buscarServicio,
    rutaDeServicio,
    sumarServicios,
    precioPaquete,
    serviciosEnRango
};