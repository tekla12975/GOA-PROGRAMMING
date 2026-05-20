//5. შექმენით Bot ობიექტი, რომელსაც ექნება id, health და speed გადაწოდებული
//დაამატეთ მეთოდები: takeDamage(dmg), რომელიც health - dmg
//run(spd), სადაც speed + spd
let Bot = {
    id: 1,
    health: 100,
    speed: 10,
    takeDamage: function(dmg) {
        this.health -= dmg;
    },
    run: function(spd) {
        this.speed += spd;
    }
};
Bot.takeDamage(20);