//1. დაწერეთ კოდი, რომელიც აიღებს მასივს [1,2,3,4,5], თითოეული ელემენტი გაამრავლოს 2-ზე და გამოიტანოს შედეგი
let yiyliyo = [1, 2, 3, 4, 5];
for (let i = 0; i < yiyliyo.length; i++) {
    console.log(yiyliyo[i] * 2);
}
//2. დაწერეთ კოდი, რომელიც აიღებს მასივს [10,15,20,25], თუ რიცხვი მეტია 18-ზე, გამოიტანოს "yes", სხვა შემთხვევაში "no"
let yiyliyo2 = [10, 15, 20, 25];
for (let i = 0; i < yiyliyo2.length; i++) {
    if (yiyliyo2[i] > 18) {
        console.log("yes");
    } else {
        console.log("no");
    }
}
//3. დაწერეთ კოდი, რომელიც აიღებს მასივს [3,6,9,12], ყველა რიცხვის ჯამი გამოთვალოს
let yiyliyo3 = [3, 6, 9, 12];
let num = 0;
for (let i = 0; i < yiyliyo3.length; i++) {
    num += yiyliyo3[i];
}
console.log(num);
//4. დაწერეთ კოდი, რომელიც აიღებს მასივს [2,4,6,8], თუ რიცხვი იყოფა 4-ზე, გამოიტანოს true, სხვა შემთხვევაში false
let yiyliyo4 = [2, 4, 6, 8];
for (let i = 0; i < yiyliyo4.length; i++) {
    if (yiyliyo4[i] % 4 === 0) {
        console.log(true);
    } else {
        console.log(false);
    }
}
//5. დაწერეთ კოდი, რომელიც აიღებს მასივს [7,14,21,28], თითოეული ელემენტი გაყოს 7-ზე და გამოიტანოს შედეგი
let yiyliyo5 = [7, 14, 21, 28];
for (let i = 0; i < yiyliyo5.length; i++) {
    console.log(yiyliyo5[i] / 7);
}
//6. დაწერეთ კოდი, რომელიც აიღებს მასივს [1,3,5,7], და დაითვალოს რამდენი კენტი რიცხვია
let yiyliyo6 = [1, 3, 5, 7];
let count = 0;
for (let i = 0; i < yiyliyo6.length; i++) {
    if (yiyliyo6[i] % 2 !== 0) {
        count++;
    }
}
console.log(count);
//7. დაწერეთ კოდი, რომელიც აიღებს მასივს [2,5,8,11], თუ რიცხვი ნაკლებია 6-ზე, გამოიტანოს "low", სხვა შემთხვევაში "high"
let yiyliyo7 = [2, 5, 8, 11];
for (let i = 0; i < yiyliyo7.length; i++) {
    if (yiyliyo7[i] < 6) {
        console.log("low");
    } else {
        console.log("high");
    }
}
//8. დაწერეთ კოდი, რომელიც აიღებს მასივს [4,9,16,25], თითოეული რიცხვიდან გამოიტანოს მისი კვადრატული ფესვი
let yiyliyo8 = [4,9,16,25];
for (let i = 0; i < yiyliyo8.length; i++) {
    console.log(Math.sqrt(yiyliyo8[i]));
   }
//9. დაწერეთ კოდი, რომელიც1 აიღებს მასივს [100,200,300], ყველა ელემენტი გაყოს 10-ზე და გამოიტანოს შედეგი
let yiyliyo9 = [100, 200, 300];
for (let i = 0; i < yiyliyo9.length; i++) {
    console.log(yiyliyo9[i] / 10);
    }
//10. დაწერეთ კოდი, რომელიც აიღებს მასივს [1,2,3,4,5], და გამოიტანოს მხოლოდ ლუწი რიცხვები
let yiyliyo10 = [1, 2, 3, 4, 5];
for (let i = 0; i < yiyliyo10.length; i++) {
    if (yiyliyo10[i] % 2 === 0) {
        console.log(yiyliyo10[i]);
    }
}
