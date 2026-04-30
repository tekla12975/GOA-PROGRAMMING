//2) დაწერეთ ფუნქცია სადაც გაიგებთ უმცირეს რიცხვს ამ მასივიდან [2,10,-20,100,90,50,40].
let numbers = [2, 10, -20, 100, 90, 50, 40];
function Min(numbers) {
    let min = numbers[0]; 
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] < min) {
            min = numbers[i]; 
        }
    }
    return min;
}
