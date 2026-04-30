//7) გაქვს მოცემული მასივი [1,2,3,4,5,6,7,8,9,10,-5,-2,20,15,-20,7] თუ რიცხვი ნაკლებია 0-ზე მაშინ აიყვანეთ კვადრატში თუ მეტია ნულზე მაგრამ ნაკლებია 10 მაშინ აიყვანეთ კუბში სხვა შემთხვევაში 5 ხარისხში აიყვანეთ.-
let yiyliyo = [1,2,3,4,5,6,7,8,9,10,-5,-2,20,15,-20,7];
for (let i = 0; i < yiyliyo.length; i++) {
    if (yiyliyo[i] < 0) {
        let num = Math.pow(yiyliyo[i], 2);
        console.log(num);
    } else if (yiyliyo[i] > 0 && yiyliyo[i] < 10) {
        let num = Math.pow(yiyliyo[i], 3);
        console.log(num);
    } else {
        let num = Math.pow(yiyliyo[i], 5);
        console.log(num);
    }
}