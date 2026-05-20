//1. შექმენით პიროვნების ობიექტები და გაადაწოდეთ მას სახელი, გვარი, ასაკი და დაბადების თარიღი. შემდგომ დაამატეთ ორი ფუნქცია: aging: ასაკს + 1 და მეორე toString: გამოიტანოს წინადადება: "{სახელი} {გვარი} დაიბადა {დაბადების თარიღი} და არის {ასაკი} წლის".
let person1 = {
    firstName: "yiyliyo",
    lastName: "yiyliyodze",
    age: 33,
    birthDate: "1993-01-01",
    aging: function() {
        this.age += 1;
    },
    toString: function() {
        return this.firstName + " " + this.lastName + " დაიბადა " + this.birthDate + " და არის " + this.age + " წლის.";
    }
};