/*
 * Question:
 * Swap Keys and Values of a Object
 *
 * Input:
 *
 * { a: "x", b: "y", c: "z" }
 * 
 * Output:
 *
 * { x: "a", y: "b", z: "c" }
 */

const obj = { a: "x", b: "y", c: "z" }

let swapped = {};

for( let [ key, value ] of Object.entries( obj ) ) {
	swapped[ value ] = key;
}

console.log(swapped);
