//1. შექმენით საფულის ობიექტი, გადააწოდეთ მფლობელის სახელი, და ბალანსი (რამდენი თანხაა ბარათზე), შეემდგომ დაამატეთ ფუნქციები: addMoney, რომელიც მიიღებს არგუმენტ amount-ს, რომელიც ბალანსს უნდა დაემატოს. შემდეგ კი შექმენით მეორე ფუნქცია spendMoney, რომელიც მიიღებს არგუმენტ amount-ს: balance - amount
let wallet = {
    owner : "yiyliyo",
    balance : 100,
    addmoney : function(amount)
    {
        this.balance += amount;
    }

};
wallet.addmoney(50);