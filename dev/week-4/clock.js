class Clock{
	timer = null;

show(){

 let date = new Date();
 let hours = date.getHours();
 let minutes = date.getMinutes();
 let seconds = date.getSeconds();
 console.log(`${hours} : ${minutes} : ${seconds} `);
}

stop(){
 clearInterval(this.timer);
} 

start(){
 this.timer = setInterval(this.show,1000);
}

} 

let obj = new Clock();
obj.show();
obj.start();
obj.stop();

