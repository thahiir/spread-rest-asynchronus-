const arr1 = [1,2,3];
const arr2 = [...arr1,4,5];
console.log(arr2);

const numbers = [10,20,30];
const copy =[...numbers];
console.log(copy);

const users = {name:"Arun",age:20};
const userdetails = {...users,city:"Calicut"};
console.log(userdetails);


function mul (a,b,c){
    return a*b*c;
}
const num = [11,23,21];
console.log(mul(...num));