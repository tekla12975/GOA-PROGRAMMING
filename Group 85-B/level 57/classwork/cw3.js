//3. გამოიყენე do... while loop, მასივი: [2, 4, 6, 8]. შეკრიბე ყველა რიცხვი და გამოიტანე მათი ჯამი
let yiyliyo = [2, 4, 6, 8];
let num = 0;
let i = 0;
do {
    num += yiyliyo[i];
    i++;
}
while (i < yiyliyo.length);
console.log(num);