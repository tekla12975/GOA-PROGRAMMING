//1) დაწერეთ ფუნქცია რომლის საშუალებით გაიგებთ რიცხვი კენტია თუ ლუწი.
function yiyliyo1(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}
console.log(yiyliyo1(4));