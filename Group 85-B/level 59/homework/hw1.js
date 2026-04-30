//1. გაქვს რიცხვების მასივი $[1, 15, 8, 22, 5, 30]$. გამოიტანე მხოლოდ ის რიცხვები, რომლებიც 10-ზე მეტია.
const numbers = [1, 15, 8, 22, 5, 30];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 10) {
        console.log(numbers[i]);
    }
}