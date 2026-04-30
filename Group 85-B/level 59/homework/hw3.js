//აიღე სახელების მასივი, შემოატანინე მომხმარებელს სახელი, თუ შემოტანილი სახელი არსებობს სიაში მაშინ გამოიტანე მისი ინდექსი, თუ არ არსებობს მაშინ -1
const names = ["ანა", "ნიკა", "ალეწსანდრე", "ვახო", "ანასტასია"];
const userInput = prompt("შეიყვანეთ სახელი:");
let index = -1;
for (let i = 0; i < names.length; i++) {
    if (names[i] === userInput) {
        index = i;
        break;
    }
}
console.log(index);