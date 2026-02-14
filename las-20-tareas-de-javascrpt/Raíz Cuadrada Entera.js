 function raizEntera(n) {
    if (n < 0) return -1;
    let i = 0;
    // Buscamos el número que al multiplicarse por sí mismo no pase de n
    while (i * i <= n) {
        i++;
    }
    return i - 1; // Restamos uno porque el bucle se pasa por una unidad
}