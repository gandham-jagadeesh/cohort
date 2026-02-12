/* Pick only given keys from object
 *
 * 	Input:
 * 		{ name: "Rahul", age: 23, city: "Noida" }, ["name","city"]
 * 	Output:
 * 		{ name: "Rahul", city: "Noida" }
 */

let person = { name: "Rahul", age: 23, city: "Noida" };
let keys = ["name","city","mentor"];
let filtered = { };

for( let key of keys ) {
	if( key in person){
		filtered[ key ] = person[ key ];
	}
	else{
		console.log(`The ${key} specified Key Does not exist in person Object`);
	}
}

console.log( filtered );
