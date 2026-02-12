const promise = new Promise((resolve,reject)=>{
    throw new Error("broo u gonna die broo");
    reject("i am there to handle");
}).then((data)=>console.log(data),(err)=>console.log(err))
