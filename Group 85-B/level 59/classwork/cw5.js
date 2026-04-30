//. აიღეთ რაიმე მასივი და გამოიტანეთ უმცირესი რიცხვი (რამე ფუნქცია არ გამოიყენოთ)
let yiyliyo = [5, 2, 9, 1, 5, 6];
let min = yiyliyo[0];
for (let i = 1; i < yiyliyo.length; i++) {
    if (yiyliyo[i] < min) {
        min = yiyliyo[i];
    }
}
console.log(min);