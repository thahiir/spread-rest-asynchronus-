// In javascript asynchronous functions allow your code to run non-blocking operations like:
// Fetching data from apis
// Reading Files
// Waiting for Timers
// which means the program doesn't wait for a task to finish. it moves on comes back to it later. In javascript asynchronous function calls are used to perform operations like nekworks request, file reading, timers,etc.. withou tblocking the main thread. Two major cosncept used to handle asynchronous opretaion sare *callback and promises*
// Common Ways to handle Asynchronous code
// 1. Callback
// 2.promises
// 3.async/await


console.log("Start");
setTimeout(() => {
    console.log("Waiting")
}, 4000);
console.log("End");



// Promises

const mypromises = new Promise((resolve, reject) => {
 const success = true;
 setTimeout(() => {
    if(success){
        resolve("data fetched");
    }else{
        reject("error")
    }

 }, 3000);
}
);
// console.log(mypromises)
mypromises.then(result=>{
    console.log(result);
})
.catch(error =>
{
    console.log(error)
}
);



// Callbacks:- Ia a function passed as an argument to another function
function fetchdata (callback){
    setTimeout(() => {
        console.log("datafetched");
        callback();
    }, 2000);
}




// Async/Await
 

async function fetchdata() {
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        let data = await response.json();
        console.log(data);
    }catch (error){
        console.log("error", error);
    }
}
fetchdata();





