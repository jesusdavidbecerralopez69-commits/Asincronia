export function tareaPesada() {
    let suma = 0;
    for (let i = 0; i < 1e9; i++) { // ciclo muy grande
        suma += i;
    }
    return "Tarea pesada terminada";
}