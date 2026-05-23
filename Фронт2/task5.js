class Student extends User {
    #knowledge = 0;
    
    constructor(name, age) {
        super(name, age);
    }
    
    get knowledge() {
        return this.#knowledge;
    }
    
    learn() {
        this.#knowledge++;
    }
    
    hello() {
        console.log(`Hi! My name is ${this.name}. I am ${this.age} years old. And I am a student!`);
    }
}

let student = new Student("Андрей", 21);
student.hello();
student.learn();
student.learn();
console.log(student.knowledge);
student.knowledge = 100;
console.log(student.knowledge);