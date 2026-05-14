



//var

var x = 10;
var x = 20; // allowed
 console.log(x); //output:20


 //let
 let y=20;
 //let y =30 is not allowed and will throw an error
 console.log(y); //output:20

 //const
 const z=30;
 ////let y =30 is not allowed and will throw an error
 //let y =30 is not allowed and will throw an error
 console.log(z);


 // hosting
 console.log(a); //output:undefined
 var a=20;
 console.log(a);//output:20



 //primitives and reference types
 //primitives

 let num1=10;
 let num2=num1;//copy of value
 console.log(num1);//output:10
 console.log(num2);//output:10

 //reference types

 let arr1=[1,2,3];
 let arr2=arr1; //copy of reference
 console.log(arr1);//output:[1,2,3]
 console.log(arr2);//output:[1,2,3]

 arr1.push(4);
 console.log(arr1);//output:[1,2,3,4]
    console.log(arr2);//output:[1,2,3,4] because arr2 is reference to arr1

    
