 function validarTarjeta(num) {
    let suma = 0;
    let posicion = 1;

    while (num > 0) {
        let digito = num % 10;
        if (posicion % 2 === 0) {
            digito *= 2;
            if (digito > 9) digito -= 9;
        }
        suma += digito;
        num = (num - (num % 10)) / 10;
        posicion++;
    }
    return suma % 10 === 0;
}