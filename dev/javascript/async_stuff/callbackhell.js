
function load(arg1,callback){
    console.log(arg1);
    callback(20);
}

const callback = (arg2)=>{
    
    load(3,function(){})
}

load(2,callback);