export function tomarDatos(callback) {
    setTimeout(() => {
        callback("Datos obtenidos");
    }, 1000);
}

export function procesarDatos(datos, callback) {
    setTimeout(() => {
        callback(datos + " → Datos procesados");
    }, 1500);
}

export function mostrarResultado(resultado, callback) {
    setTimeout(() => {
        callback(resultado + " → Resultado final listo");
    }, 1000);
}