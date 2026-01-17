function sum(...numbers){
    console.log(numbers)
    let total = 0;
    for(let n of numbers){
        total +=n
    }
    return total
}
console.log(sum(10,20,30));
// hgfyfh