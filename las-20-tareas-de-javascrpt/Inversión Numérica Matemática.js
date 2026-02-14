 function invertirNumero(n) {
    let invertido = 0;
    let resto = 0;
    
    while (n > 0) {
        resto = n % 10; // Sacamos el último número
        invertido = (invertido * 10) + resto; // Lo empujamos a la izquierda
        n = (n - resto) / 10; // Quitamos el último dígito del original
    }
    return invertido;
}