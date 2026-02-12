
class User{
 constructor(name,age,profession){
  this.name = name;
  this.age =  age;
  this.professoin = profession;
 }

 isAdult(){
  console.log(this.age);
  console.log(this.age >= 18); 
  return this.age >= 18;
 }
}

let obj = new User("g.jagadeesh","23","IT EMPLOYEE");
obj.isAdult()
setTimeout(obj.isAdult,5000);

//why this wont work
