 function factoresPrimos(n) {
    let divisor = 2;
    while (n > 1) {
        while (n % divisor === 0) {
            console.log(divisor);
            n = n / divisor;
        }
        divisor++;
    }
}