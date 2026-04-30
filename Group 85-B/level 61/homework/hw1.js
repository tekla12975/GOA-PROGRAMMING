//2) გაქვთ მოცემული მასივი [1,2,3,5.5,6.2,10.1,7] და დაითვალეთ მათი ჯამი და დაამრგვალეთ round.
let yiyliyo = [1,2,3,5.5,6.2,10.1,7];
let sum = 0;
for (let i = 0; i < yiyliyo.length; i++) {
    sum += yiyliyo[i];
}
let roundSum = Math.round(sum);
console.log(roundSum);
