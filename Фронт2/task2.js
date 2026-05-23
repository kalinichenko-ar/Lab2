function UserFunc(name, age) {
    this.name = name;
    this.age = age;
}

UserFunc.prototype.hello = function() {
    console.log(`Hi! My name is ${this.name}. And I am ${this.age} years old.`);
};

let user2 = new UserFunc("Андрей", 21);
user2.hello();