 function sumaDivisores(num) {
    let suma = 0;
    for (let i = 1; i < num; i++) {
        if (num % i === 0) {
            suma += i;
        }
    }
    return suma;
}

function sonAmigos(a, b) {
    return (sumaDivisores(a) === b && sumaDivisores(b) === a);
}