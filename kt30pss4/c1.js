let n = +prompt("Nhập số n");

if (n % 2 == 0) {
    console.log("Số chẵn");
} else {
    console.log("Số lẻ");
}

if (n > 0) {
    console.log("Số dương");
} else if (n < 0) {
    console.log("Số âm");
} else {
    console.log("Bằng 0");
}

if (n > 0) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
} else {
    console.log("n không hợp lệ");
}
