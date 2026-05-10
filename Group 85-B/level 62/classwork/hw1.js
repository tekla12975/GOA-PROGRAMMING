//1. შექმენით მანქანის ობიექტი, იყოს მოცემული სიჩქარე, რაც უნდა უდრიდეს 0-ს. ასევე მიუთეთ მანქანის ბრენდი, მოდელი, გამოშვების წელი და ფერი.
//ობიექტში ჩაამატეთ რამე ნებისმიერი ორი გასაღები, რაც მანქანის აგებულობას შეეხება (property.newKey <- ეს გამოიყენეთ)
let car = {
    speed: 120,
    brand: "Toyota",
    model: "yiyliyo",
    year: 2020,
    color: "Red",
    engineType: "V6",
    fuelType: "Gasoyiyliyo"
};

console.log(car);
//ობიექტში ჩაამატეთ რამე ნებისმიერი ორი გასაღები, რაც მანქანის აგებულობას შეეხება (property.newKey <- ეს გამოიყენეთ)
car.doors = 4;
car.transmission = "Automatic";
ა

//3. ჩაამატეთ სამი ფუნქცია: აჩქრება: სიჩქარეს + 10; შენელება: სიჩქარეს - 10. თუ სიჩქარე 10ზე ნაკლებია, მაშინ სიჩქარე 0ზე უნდა დავარდეს, არ უნდა იყოს უარყოფითი. მესამე კი იქნება toString ფუნქცია, რომელიც გამოიტანს წინადადებას: "მანქანა {ბრენდი}, {მოდელი}, გამოიშვა {წელი} წელს და არის {ფერი} ფერის."
car.acc = function() {
    this.speed += 10;
}
car.dec = function() {
    this.speed -= 10;
    if (this.speed < 10) {
        this.speed = 0;
    }
    car.toString = function() {
        return "მანქანა " + this.brand + ", " + this.model + ", გამოიშვა " + this.year + " წელს და არის " + this.color + " ფერის.";
    }
    console.log(car.speed)
    console.log(car.toString());
}
