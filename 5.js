export function servicioA(tiempo, falla) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            falla ? reject("Error A") : resolve("Disponible");
        }, tiempo);
    });
}

export function servicioB(tiempo, falla) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            falla ? reject("Error B") : resolve("Datos usuario");
        }, tiempo);
    });
}

export function servicioC(tiempo, falla) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            falla ? reject("Error C") : resolve("Historial listo");
        }, tiempo);
    });
}

export function servicioD(datosB, datosC, tiempo) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Recomendaciones generadas");
        }, tiempo);
    });
}