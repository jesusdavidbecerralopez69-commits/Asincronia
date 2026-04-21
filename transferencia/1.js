export function entregarPaquete(paquete) {
    return new Promise((resolve, reject) => {
        const inicio = Date.now();

        setTimeout(() => {
            const fin = Date.now();
            const fallo = Math.random() < 0.2; // 20% probabilidad de fallo

            if (fallo) {
                reject({
                    id: paquete.id,
                    error: "Entrega fallida",
                    inicio,
                    fin
                });
            } else {
                resolve({
                    id: paquete.id,
                    inicio,
                    fin,
                    duracion: (fin - inicio) / 1000 // segundos
                });
            }
        }, paquete.tiempo);
    });
}