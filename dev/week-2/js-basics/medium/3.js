/*
 *
 * 	Remove falsy values from object
 * 	
 * 	Input:
 * 		{ a: 0, b: null, c: "hello", d: undefined, e: 5 }
 *
 * 	Output:
 * 		{ c: "hello", e: 5 }
 */


let obj = { a: 0, b: null, c: "hello", d: undefined, e: 5 }
let res = {};
for( let key of Object.keys( obj )){
	if( obj[key] ){
		res[ key ]  = obj[key];
	}
}
console.log(res);
