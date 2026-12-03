"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let student = {
    name: "Andrew",
    age: 22,
    course: "Comp Science",
    isEnrolled: true,
};
let student2 = {
    name: "Jane",
    age: 20,
};
console.log(student);
console.log(student2);
function displayStudent(student) {
    console.log(student.name);
    console.log(student.age);
    console.log(student.course);
}
displayStudent({
    name: "Sam",
    age: 21,
    course: "Software Engineering",
});
function createStudent(name, age) {
    return {
        name: "Jack",
        age: 22,
    };
}
let student3 = {
    name: "John",
    age: 22,
    course: "Nursing",
};
let student4 = {
    name: "Jill",
    age: 21,
    course: "Nursing",
};
let name = "Alex";
let name2;
let scores = [75, 82, 90, 88];
console.log(student3, student4);
console.log(name, scores);
let person1 = {
    name: "Alex",
    age: 27,
    job_title: "SRE Engineer",
};
let teacher = {
    name: "Mary",
    age: 40,
    job_title: "Teacher",
    teacher_id: 12,
    subjects: ["English", "French"],
};
console.log(person1);
console.log(teacher);
let car1 = {
    no_of_doors: 4,
    engine_size: " 2000CC",
    yom: 2018
};
//# sourceMappingURL=objects.js.map