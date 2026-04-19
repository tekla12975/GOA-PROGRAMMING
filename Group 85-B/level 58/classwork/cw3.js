//3) hard - დაწერეთ ფუნქცია რომლის საშუალებით გამოიტანთ უდიდეს მნიშვნელობას ამ მასივიდან [1,2,10,-20,30,100,5].
let yiyliyo = [1, 2, 10, -20, 30, 100, 5];
function findMax(yiyliyo) {
    let max = yiyliyo[0]; 
    for (let i = 1; i < yiyliyo.length; i++) {
        if (yiyliyo[i] > max) {
            max = yiyliyo[i]; 
        }
    }
    return max;
}