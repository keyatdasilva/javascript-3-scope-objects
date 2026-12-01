
// TODO: Create a global variable called globalCount
let globalCount = 0;
console.log("Starting globalCount:", globalCount);


// TODO: Create a function that demonstrates local scope
function showLocalScope() {
  let localCount = 10;
  console.log("Inside the function, localCount:", localCount);
  console.log("Inside the function, globalCount:", globalCount);
}

showLocalScope();
console.log("Outside the function, localCount is:", typeof localCount);


// TODO: Create a function that tries to modify both variables
function modifyVariables() {
  globalCount = globalCount + 1;
  console.log("globalCount was changed to:", globalCount);

  try {
    localCount = localCount + 1;
  } catch (error) {
    console.log("Could not change localCount:", error.message);
  }
}

modifyVariables();
console.log("globalCount outside the function:", globalCount);


// TODO: Create a Student constructor function
function Student(name, age, course) {
  // "this" means the new student being created
  this.name = name;
  this.age = age;
  this.course = course;

  this.introduce = function () {
    console.log(`Hi, I'm ${this.name}, I'm ${this.age} and I study ${this.course}.`);
  };
}


// TODO: Create several student instances
const student1 = new Student("Thandi", 20, "Web Development");
const student2 = new Student("Liam", 22, "Graphic Design");
const student3 = new Student("Aisha", 19, "Data Science");

student1.introduce();
student2.introduce();
student3.introduce();


student1.age = 21;
student2.city = "Cape Town";
delete student3.course;
console.log(student1);
console.log(student2);
console.log(student3);


// TODO: Create an object literal with nested properties
const school = {
  name: "Code School",
  address: {
    street: "12 Main Road",
    city: "Cape Town",
  },
  course: {
    title: "Front-End Web Development",
    module: {
      number: 1,
      topic: "Scope and Objects",
    },
  },
  describe: function () {
    console.log(`${this.name} is in ${this.address.city} and teaches ${this.course.title}.`);
  },
};

console.log("City:", school.address.city);
console.log("Topic:", school.course.module.topic);
school.describe();