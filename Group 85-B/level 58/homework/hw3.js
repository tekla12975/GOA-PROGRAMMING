
//3) დაწერეთ ფუნქცია სადაც კენტ რიცხვებს აიყვანთ კვადრატში და ლუწს კუბში ხოლო თუ რიცხვი ნულის ტოლია გამოიტანეთ "Zero".
function processNumber(num) {
    if (num === 0) {
        return "Zero";
    } else if (num % 2 === 0) {
        return Math.pow(num, 3); 
    } else {
        return Math.pow(num, 2); 
    }
}
