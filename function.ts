//param type annotation
function add(a:number , b:number){
    return a+b
}


let sum1 =add(12,23.4)
console.log(sum1)


// param type annotation with function return type
function add_values(a:number,b:number):number{
    return a+b
}


//funcs that dont return a value : void 


function greeting(name : string) :void{
    console.log("Hello " , name)
}

greeting("Jack")


function hello(name ?: string) : void{
    console.log("Hello ${name}")
}

hello("Anne")
hello()



// Task 1
//Write a function called calculateDiscount that:
//Accepts a product price.
//Accepts a discount percentage (default value: 10).
//Returns the final price after applying the discount.

function calculateDiscount(price: number, discount: number = 10): number {
    let result = price - (price * discount / 100);
    return result;
}

console.log(calculateDiscount(1000));
console.log(calculateDiscount(1000, 20));


// Task 2
//Write a function called createProfile that:
//Accepts a name (required).
//Accepts an age (optional).
//Returns a string describing the user.
//If age isn't provided, return "John's age is unknown".

function createProfile(name: string, age?: number): string {
    if (age) {
        return name + " is " + age + " years old";
    } else {
        return name + "'s age is unknown";
    }
}

console.log(createProfile("John"));
console.log(createProfile("Abdimalik", 26));


// Task 3
//Write a function called getGrade that:
//Accepts a student's marks (0–100).
//Returns:
//70–100: "A"
//60–69: "B"
//50–59: "C"
//40–49: "D"
//Below 40: "F"

function getGrade(marks: number): string {
    if (marks >= 70) {
        return "A";
    } else if (marks >= 60) {
        return "B";
    } else if (marks >= 50) {
        return "C";
    } else if (marks >= 40) {
        return "D";
    } else {
        return "F";
    }
}

console.log(getGrade(85));
console.log(getGrade(65));
console.log(getGrade(55));
console.log(getGrade(45));
console.log(getGrade(30));
