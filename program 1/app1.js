function calculate(){
    const num1 = parseFloat(document.getElementById("num1").value);
const num2 = parseFloat(document.getElementById("num2").value);
const operation = document.getElementById("operation").value;
let result;

if(isNaN(num1) || isNaN(num2)){
 result = "enter a valid number";
}
else{
switch(operation){
    case "add" :
        result = num1 + num2;
        break;


    case "subraction":
         result = num1 - num2;
        break;
    case "multiplication" :
        result =num1 * num2;
        break;
    case "division" :
        if (num2 === 0){
            result ="can't divide by zero";
        }
        else{
        result = num1/num2;
        }
        break;
    default :
    result = "invalid operation"
}
}
result = document.getElementById("result").innerText = "Result :"+ result
}