//3. შექმენით ფუნქცია light, გადააწოდეთ isOn = false. დაამატეთ ფუნქცია turnOn, რომელიც isOnს მიანიჭებს true-ს. შემდეგ მეორე ფუნქცია turnOff, რომელიც  isOn-ს მიანიჭებს false-ს
let light = {
    isOn: false,
    turnOn: function(){
        this.isOn = true;
    },
    turnOff: function(){
        this.isOn = false;
    }
}