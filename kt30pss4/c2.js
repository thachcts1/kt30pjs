let n = +prompt("nhap n");

for (let i = 1; i <= 50; i++) {

    if (i % 5 == 0) {
        console.log("Buzz");
    } 
    else if (i % 3 == 0) {
        console.log("Fizz");
        n += i;
    } 
    else if (i % 3 ==0 && i % 5 ==0) {
        console.log("FizzBuzz");
    } 
    else {
        console.log(i);
    }
}

console.log("Tổng các số Fizz là:", n);
