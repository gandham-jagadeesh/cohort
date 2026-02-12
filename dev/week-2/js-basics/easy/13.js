/*
 * Capitalize string values inside object
 * 	Input:
 * 		{ name: "alice", city: "delhi" }
 * 	Output:
 * 		{ name: "Alice", city: "Delhi" }
 */

let obj = { name: "alice", city: "delhi" }
for( let key of Object.keys( obj )) {
	let str = obj[ key ];
	let capitalized = str.charAt(0).toUpperCase() + str.slice(1);
	obj[ key] = capitalized;

}
console.log(obj);
 
