// TODO: Create a global variable called globalCount
let globalCount = 10;

// TODO: Create a function that demonstrates local scope
function localScope() {
    let localCount = 5;
    console.log(localCount);
}

localScope();
// TODO: Create a function that tries to modify both variables
function modifyVariables() {
    globalCount = 20;
    let localCount = 15;

    console.log(globalCount);
    console.log(localCount);
}

modifyVariables();

// TODO: Create a Student constructor function
function Student(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
}

// TODO: Create several student instances
let student1 = new Student("Lizwa", 18, "JavaScript");
let student2 = new Student("Mika", 19, "HTML");
let student3 = new Student("Emihle", 20, "CSS");

console.log(student1);
console.log(student2);
console.log(student3);


// TODO: Create an object literal with nested properties
let school = {
    name: "Cape College",
    location: {
        city: "Cape Town",
        country: "South Africa"
    },
    courses: {
        first: "JavaScript",
        second: "HTML"
    }
};

console.log(school);