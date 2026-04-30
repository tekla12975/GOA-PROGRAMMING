//5) გაქვთ მოცემული მასივი [1.0111,2.2229,5.01341,10.000003] და დაითვალეთ მათი ჯამი და მოაშორეთ რიცხვები წერტილის მერე trunc.
let yiyliyo = [1.0111,2.2229,5.01341,10.000003];
let sum = 0;
for (let i = 0; i < yiyliyo.length; i++) {
    sum += yiyliyo[i];
}
let truncSum = Math.trunc(sum);
console.log(truncSum);
