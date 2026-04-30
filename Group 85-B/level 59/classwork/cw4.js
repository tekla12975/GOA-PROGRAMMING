//4. აიღეთ რაიმე მასივი და გამოიტანეთ უდიდესი რიცხვი (რამე ფუნქცია არ გამოიყენოთ)
let numbers = [1, 5, 3, 9, 2];
let max = numbers[0];
for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
        max = numbers[i];
    }
}
console.log(max);