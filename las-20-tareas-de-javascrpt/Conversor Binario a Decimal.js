 function binarioADecimal(binario) {
    let decimal = 0;
    let potencia = 1; // Esto representa 2^0, luego 2^1, etc.
    
    while (binario > 0) {
        let ultimoDigito = binario % 10;
        if (ultimoDigito === 1) {
            decimal = decimal + potencia;
        }
        potencia = potencia * 2; // Duplicamos para la siguiente posición
        binario = (binario - ultimoDigito) / 10;
    }
    return decimal;
}