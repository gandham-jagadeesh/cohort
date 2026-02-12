/*
 * Convert object to query string
 *
 *	Input:
 * 		{ name: "Alice", age: 25 }
 * 	Output:
 * 		"name=Alice&age=25"
 */

let obj = { name: "Alice", age: 25 , gender:'M' }
let arr = new Array();
for( let [ key,value ]  of Object.entries( obj )){
	arr = [ ...arr, `${key}=${value}`];
}

let result = "";
for( let curr = 0 ; curr < arr.length ; curr++ ){
	result += arr[ curr ] + "&";
}
result = result.slice(0,result.length-1);
console.log(result);
