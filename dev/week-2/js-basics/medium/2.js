/*
 *
 *
 *
 * Transform API response to object (id -> name )
 * 	Input:
 * 		[
 * 				{ id: 1, name: "Alice" },
 *				{ id: 2, name: "Bob" }
 * 		]
 *
 * 	Output:
 * 		{ 1: "Alice", 2: "Bob" }
 */

let usersResponse = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
]

let mappedObject = { };

for( let user of usersResponse){
	mappedObject[ user.id ] = user.name;
}

console.log( mappedObject );
