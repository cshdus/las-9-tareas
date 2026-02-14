 function diamanteHueco(n) {
    let mitad = (n + 1) / 2;

    // Parte superior
    for (let i = 1; i <= mitad; i++) {
        let linea = "";
        // Espacios iniciales
        for (let j = 1; j <= mitad - i; j++) linea += " ";
        // Asteriscos y hueco
        for (let j = 1; j <= (2 * i - 1); j++) {
            if (j === 1 || j === (2 * i - 1)) linea += "*";
            else linea += " ";
        }
        console.log(linea);
    }
    // Parte inferior
    for (let i = mitad - 1; i >= 1; i--) {
        let linea = "";
        for (let j = 1; j <= mitad - i; j++) linea += " ";
        for (let j = 1; j <= (2 * i - 1); j++) {
            if (j === 1 || j === (2 * i - 1)) linea += "*";
            else linea += " ";
        }
        console.log(linea);
    }
}