//--3) გაქვთ მოცემული მასივი [33,23,3,2.3,9.2,14.1,7] და დაითვალეთ მათი ჯამი და დაამრგვალეთ floor.
let yiyliyo = [33,23,3,2.3,9.2,14.1,7];
let sum = 0;
for (let i = 0; i < yiyliyo.length; i++) {
    sum += yiyliyo[i];
}
let floorSum = Math.floor(sum);
console.log(floorSum);
