//2. შექმენით ცხოველის ობიექტი, რომელსაც გადააწოდებთ სახელს და isHungry (რომელიც უდრის true-ს). დაამატეთ ფუნქცია eat, რომელიც isHungry = false და გამოიტანს "{ცხოველის სახელი} დანაყრდა'.
let animal ={
    name: "yiyliyo",
    isHungry: true,
    eat: function( ){
        this.isHungry =false;
        return this.name + "danayrda";
    }

}