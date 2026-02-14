 function cajero(monto) {
    let b100 = 0, b50 = 0, b20 = 0, b10 = 0, b5 = 0, b1 = 0;

    while (monto >= 100) { monto -= 100; b100++; }
    while (monto >= 50) { monto -= 50; b50++; }
    while (monto >= 20) { monto -= 20; b20++; }
    while (monto >= 10) { monto -= 10; b10++; }
    while (monto >= 5) { monto -= 5; b5++; }
    while (monto >= 1) { monto -= 1; b1++; }

    console.log("Billetes 100:", b100);
    console.log("Billetes 50:", b50);
    console.log("Billetes 20:", b20);
    console.log("Billetes 10:", b10);
    console.log("Billetes 5:", b5);
    console.log("Billetes 1:", b1);
}