let textbox = document.getElementById("screen");
let operations = [];
let answer;
let temp;

function add1(){
    textbox.value += "1";
    operations.push("1"); // Fixed: pushes only "1"
}
function add2(){
    textbox.value += "2";
    operations.push("2");
}
function add3(){
    textbox.value += "3";
    operations.push("3");
}
function add4(){
    textbox.value += "4";
    operations.push("4");
}
function add5(){
    textbox.value += "5";
    operations.push("5");
}
function add6(){
    textbox.value += "6";
    operations.push("6");
}
function add7(){
    textbox.value += "7";
    operations.push("7");
}
function add8(){
    textbox.value += "8";
    operations.push("8");
}
function add9(){
    textbox.value += "9";
    operations.push("9");
}
function add0(){
    textbox.value += "0";
    operations.push("0");
}
function adddot(){
    textbox.value += ".";
    operations.push(".");
}
function addplus(){
    textbox.value += "+";
    operations.push("+");
}
function addminus(){
    textbox.value += "-";
    operations.push("-");
}
function addmultiply(){
    textbox.value += "*";
    operations.push("*");
}
function adddivide(){
    textbox.value += "/";
    operations.push("/");
}
function addpercent(){
    textbox.value += "/100"; // Percent usually means divide by 100 in math strings
    operations.push("/100");
}
function addequal(){
    temp = operations.join("");
    answer = eval(temp);
    textbox.value = answer;
    operations = [answer.toString()];
}
function Clear(){
    textbox.value = "";
    operations = [];
}
