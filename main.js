let Apple = function (){
    this.weight = 10;

    this.getWeight = function () {
        return this.weight;
    }
    this.isEmpty = function () {
        return this.weight === 0;
    }
    this.decrease = function () {
        if (this.weight > 0){
            this.weight--;
        } else
            console.log('Đã ăn hết táo');
    }
}
let Hunan = function (name, gender, weight) {
    this.name = name;
    this.gender = gender;
    this.weight = weight;

    this.getName = function () {
        return this.name;
    }
    this.setName = function (name) {
        this.name = name;
    }
    this.getWeight = function () {
        return this.weight;
    }
    this.setWeight = function (weight) {
        this.weight = weight;
    }

    this.isMale = function () {
        return this.gender;
    }
    this.setGender = function (gender) {
        this.gender = gender;
    }
    this.say = function (string) {
        console.log(this.name + " nói: " + string);
    }
    this.checkApple = function (apple) {
        return !apple.isEmpty();
    }
    this.eat = function (apple) {
        if (this.checkApple(apple)) {
            apple.decrease();
            this.weight++;
            console.log(this.name + " đã ăn một miếng táo");
        } else
            console.log("Đã ăn hết táo");
    }
}

let apple = new Apple();
let adam = new Hunan('Adam', true, 70);
let eva = new Hunan('Eva', false, 50);

while (!apple.isEmpty()) {
    adam.eat(apple);
    console.log("Cân nặng Adam: " + adam.getWeight() + " | Táo còn: " + apple.getWeight());

    if (!apple.isEmpty()) {
        eva.eat(apple);
        console.log("Cân nặng Eva: " + eva.getWeight() + " | Táo còn: " + apple.getWeight());
    }
}

console.log("--- Táo đã hết ---");
adam.say("Hết táo rồi Eva ơi!");