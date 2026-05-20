//1. ახსენით როგორ მუშაობს Binary Search ალგორითმი
//binary search -საძიებო სივრცის განმეორებით გაყოფს ნახევრად ,სანამ მნიშვნელობა არ მოიძებნება ან სივრცე ცარიელად იწნება


//2. ახსენით როგორ მუშაობს Linear Search ალგორითმი
//linear search-სიის თითოეული ნივთის შეამოწმებს თიტოეულად, სანამ არ იპოვის რომელსაც ეძებს.



//3. ახსენით რა არის Factory Function
//factory function-ნებისმიერი რეგულარული ფუნქცია , რომელიც აბრუნებს ახალ ობიექტს.(ogond klasi ara!)


//4. შექმენით factory function, ერთი იყოს createItem, რომლის არგუმენტები იქნება name, type, value, ამის შემდეგ კი ამ ფუნქციის გამოყენებით შექმენით რაიმე ცვლადი
function createItem(name, type, value) {
    return {
        name: name,
        type: type,
        value: value
    };
}
const item1 = createItem("yiyliyo", "kompoti", 100);
console.log(item1);

