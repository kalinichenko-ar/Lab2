class User {
    #age;
    
    constructor(name, age) {
        this.name = name;
        this.age = age;
        this._tel = "";
    }
    
    get age() {
        return this.#age;
    }
    
    set age(value) {
        if (Number.isInteger(value) && value >= 1 && value <= 100) {
            this.#age = value;
        } else {
            console.log("Ошибка: возраст должен быть целым числом от 1 до 100");
        }
    }
    
    get tel() {
        return this._tel;
    }
    
    set tel(value) {
        let phoneRegex = /^\+7\d{10}$/;
        if (phoneRegex.test(value)) {
            this._tel = value;
        } else {
            console.log("Ошибка: телефон должен быть в формате +7xxxxxxxxxx");
        }
    }
    
    hello() {
        console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
    }
}

let user1 = new User("Андрей", 21);
user1.hello();
user1.tel = "+71234567890";
console.log(user1.tel);
user1.tel = "123";
user1.age = 150;
user1.age = 30;
console.log(user1.age);