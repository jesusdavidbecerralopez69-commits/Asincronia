export function operacionAsincrona(callback) {
    setTimeout(() => {
        callback("Operación completada después de 2 segundos");
    }, 2000);
}