export function tomarDatos() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Datos obtenidos");
        }, 1000);
    });
}

export function procesarDatos(datos) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(datos + " → Datos procesados");
        }, 1500);
    });
}

export function mostrarResultado(resultado) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(resultado + " → Resultado final listo");
        }, 1000);
    });
}