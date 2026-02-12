const promise = new Promise((resolve,reject)=>{
    resolve("hi i am resolved");
}).then((res)=>{console.log(res)},()=>{})

console.log(promise);


function delay(time){
    return new Promise((resolve,reject)=>{
        setTimeout(resolve,time);
    });
}

const res = delay(3000).then(()=>{console.log('hi i am executed after 3000 m seconds');})