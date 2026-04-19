//2) დაწერეთ ფუნქცია სადაც რიცხვს აიყვანთ კვადრატში თუ იგი დადებითია და თუ უარყოფითი აიყვანეთ კუბში.elif use
let num = -5;
function yiyliyo(num) {
    if (num > 0) {
        return num * num; 
    } else if (num < 0) {
        return num * num * num; 
    } else {
        return 0; 
    }
}