//1
function sayHello() {

    return "Hello, World!";
}
function addNumbers() {

    return 5 + 3;
}
function executeCallback (callback){
    return callback();
}
//Additional test case
function multiplyNumbers(){
    return 5 * 3;
}
console.log(executeCallback(sayHello));
console.log(executeCallback(addNumbers));
console.log(executeCallback(multiplyNumbers));

// si executeCallback may function na (callback) as an input
// then tatawagin nya yung function using callback()
// kahit anong i-return ni callback yun yung magiging otput ng executeCallback


//2

const greetJohn = createGreeter("John");
greetJohn(); 

const greetMary = createGreeter("Mary");
greetMary();

//Additional test case
const greetMarlyn = createGreeter("Marlyn");
greetMarlyn();

function createGreeter(name){
//the function takes one argument (name) ito po yung string
    return function(){
    //instead po na mag return sya ng value like number or strings, mag rereturn po sya ng new function
    //yung new function po mareremember nya yung "name" that you passed in, ito po yung tinatawag na closure
        console.log(`Hello, ${name}!`);
    };
}