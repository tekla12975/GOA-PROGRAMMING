//6) გაქვთ მოცემული მასივი [4,2,7,3] და დაითვალეთ მათი ჯამი და გამოიტანე მაგ ფესვიდან კვადრატი sqrt.
let yiyliyo = [4,2,7,3];
let sum = 0;
for (let i = 0; i < yiyliyo.length; i++) {
    sum += yiyliyo[i];
}
let sqrtSum = Math.sqrt(sum);
console.log(sqrtSum);
