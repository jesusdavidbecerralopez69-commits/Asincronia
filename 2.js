export function entregarPaquete(paquete) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const fallo = Math.random() < 0.2;

            if (fallo) {
                reject({ id: paquete.id, mensaje: "Error en la entrega" });
            } else {
                resolve({
                    id: paquete.id,
                    tiempo: paquete.tiempo / 1000 // segundos
                });
            }
        }, paquete.tiempo);
    });
}