//გაქვს მასივი, სადაც წერია როგორც დადებითი, ისე უარყოფითი რიცხვები. დაითვალე, რამდენი უარყოფითი რიცხვია მასივში.
let yiyliyo = [1, -2, 3, -4, 5];
let count = 0;
for (let i = 0; i < yiyliyo.length; i++) {
    if (yiyliyo[i] < 0) {
        count++;
    }
}
    console.log(count);