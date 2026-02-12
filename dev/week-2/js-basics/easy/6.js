/*
*
* Group people by city
*
*       Input:
*               [
*                       { name: "A", city: "Delhi" },
*                       { name: "B", city: "Mumbai" },
*                        { name: "C", city: "Delhi" }
*               ]
*       
*       Output:
*               { Delhi: ["A", "C"], Mumbai: ["B"] }
*/

let object = [ 

  { name: "A", city: "Delhi" },
  { name: "B", city: "Mumbai" },
  { name: "C", city: "Delhi" }
]

let filteredObject = new Object();

for( let obj of object ){

        if( obj.city in filteredObject ) { 

                filteredObject[ obj.city ] = [ ... filteredObject[ obj.city ]  , obj.name ];

        }
        else{
                filteredObject [ obj.city ] = [ obj.name ];

        }    
}

console.log( filteredObject );

