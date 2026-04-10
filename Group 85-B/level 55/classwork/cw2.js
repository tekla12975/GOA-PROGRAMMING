//2. დაწერეთ კოდი, რომელიც აიღებს მასივს, მაგლითად: [5, 12, 7, 20, 3, 8], თუ რიცხვი მეტია 10ზე, გამოიტანოს "დიდი", სხვა შემთხვევაში "პატარა"
let yiyliyo = [5, 12, 7, 20, 3, 8];
for (let i = 0; i < yiyliyo.length; i++) {
    if (yiyliyo[i] > 10) {
        console.log("didi");
    } else {
        console.log("patara");
    }
}