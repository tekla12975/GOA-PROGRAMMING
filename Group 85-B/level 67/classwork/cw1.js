//1. დაწერეთ Linear Search-ის კოდი, მასივი იყოს ასეთი: [12, 5, 78, 45, 11, 8, 34] (target 11).
const arr = [12, 5, 78, 45, 11, 8, 34];
const target = 11;
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i; 
        }
    }
    return -1; 
}
console.log(linearSearch(arr, target));