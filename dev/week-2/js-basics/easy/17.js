/*
 *
 * Convert array of objects to lookup by id
 * 	Input:
 * 		[{ id: 1, name: "A" }, { id: 2, name: "B" }]
 * 	Output:
 * 		{ 1: { id:1, name:"A" }, 2: { id:2, name:"B" } }
 */

let obj = [{ id: 1, name: "A" }, { id: 2, name: "B" }]
let lookupObj = {};
for( let [ key,val] of Object.entries( obj )){
	lookupObj[ val.id ] = val;
}
console.log( lookupObj );
