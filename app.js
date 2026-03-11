// for loops - takrorlash oreratorlari

// while - davomida
let num = 10; // 9, 8, 7, .... 0
// true, true, true, ..... false
while (num > 0) {
    console.log(num); // 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
    // infinity loop
    num = num - 1
}

// do while
do {
    console.log(num)
    num = num - 1;
} while (num > 0)

// for - array elementlari va index muhim bolganda ishlatiladi
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
