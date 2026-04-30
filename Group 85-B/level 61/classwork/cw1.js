//1) Math გამოყენებით დაამრგვალეთ რიცხვი 9.5 round მეშვეობით.
let num = 9.5;
let Num = Math.round(num);
console.log(Num);

//2) Math გამოყენებით დაამრგვალეთ რიცხვი 9.8 floor მეშვეობით.
let num1 = 9.8;
let Num1 = Math.floor(num1);
console.log(Num1);

//3) Math გამოყენებით დაამრგვალეთ რიცხვი მეტობისკენ ceil მეშვეობით.
let num2 = 9.2;
let Num2 = Math.ceil(num2);
console.log(Num2);

//4) Math გამოყენებით გამოიტანეთ რიცხვის კვადრატი ფესვიდან 49 sqrt მეშვეობით.

let num3 = 49;
let Num3 = Math.sqrt(num3);
console.log(Num3);

//5) გაქვთ მოცემული მასივი [1,2,3,4,5,6,7,8,9,10]
//თუ რიცხვი ლუწია გამოიტანეთ მისი კუბი pow მეშვეობით.
let yiyliyo = [1,2,3,4,5,6,7,8,9,10];
for (let i = 0; i < yiyliyo.length; i++) {
    if (yiyliyo[i] % 2 === 0) {
        let num = Math.pow(yiyliyo[i], 3);
        console.log(num);
    }
}
