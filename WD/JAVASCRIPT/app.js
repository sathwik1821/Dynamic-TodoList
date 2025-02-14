// console.log("sathwik");
// console.group("iam writing this from js file");

// // tempalte lietrals
// let a =12;
// let b=13;
// console.log("The total price is "+(a+b)+" rupees");//witout temlate literals
// console.log(`The total price is ${a+b} rupeees`);

// //diff between == and ===
// let numi=18;
// let nums="18";
// console.log(numi==nums);
// console.log(numi===nums);


// //comparsion operatoes
// let age=18;
// if(age>=18)
// {
//     console.log("can vote");
// }
// else
// {
//     console.log("you cannot vote");
// }



// //alerts and prompts
// alert("Something is Wrong");
// prompt("Please enter your Roll no: ");

// let name1=prompt("enter your name");
// let age1=prompt("enter your age");

// alert(`your name is ${name1} and your age is ${age1}` );


// arrays
// let students=["sathwik","sanvith"];
// console.log(students[1]);


//loops
//for loop
// for(let i=0;i<=5;i++){
//     console.log(i);
// }


// let n=prompt("enter a number");
// for(let i=1;i<=10;i++)
// {
//     console.log(n*i);
// }


// let guess=prompt("enter the guessing movie: ");
// let fav="avatar";
// while(guess!=fav && guess!="quit")
// {
//     alert("guess is wrong");
//     guess=prompt("enter the guessing movie: ");
// }


// //object literals
// student=
// {
//     name:"sathwik",
//     age:20,
//     marks:[30,40,40]
// };


// console.log(student);

// console.log(student.age);

// console.log(typeof(student));


// //upation
// student.city="hyderabad";//addign anoether property

// console.log(student);

// student.city="vizag";//updating existing

// console.log(student);



// //math object
// console.log(Math.pow(2,3));
// console.log(Math.floor(9.8));
// console.log(Math.ceil(9.2));
// console.log(Math.random());
// console.log(Math.abs(-43));
// console.log(Math.PI);
// console.log(Math.E);


// //integer between 1 to 100
// let n=Math.random();
// let n1=n*100;
// let n2=n1+1;
// console.log(Math.foor(n2));


// //Guessing Game
// let max=prompt("Enter the max number");

// let n=Math.floor(Math.random()*max)+1;

// let guess=prompt("Enter your Guess");

// while(true)
// {
//     console.log(`your guess is ${guess}`);
//     if(guess==n)
//     {
//         console.log("congratulations");
//         break;
//     }
//     else if(guess=="quit")
//     {
//         console.log("your are qutting");
//         break;
//     }
//     else
//     {
//         guess=prompt("Sorry  your Guess is wrong Try Again.");
//     }
// }




// //funcitons
// function hello()
// {
//     console.log("hello from functionn");
// }

// hello();


// //object literals
// student=
// {
//     name:"sathwik",
//     age:20,
//     marks:[30,40,40],
//     printName()
//     {
//         console.log(this.name)
//     }
// };

// console.log(student.name);
// student.printName();


// //try and catch
// try
// {
//     console.log(a);
// }

// catch
// {
//     console.log("variable a doesnt exist");
// }



//set time out and set interval fucnitns

// function hello()
// {
//     console.log("hello after 2s");
// }

// setInterval(hello,2000);


// //Many more array funcitnos
// //finding max in array using reduce function
// let arr=[1,2,3,43,23,2,12];
// let maxNum=arr.reduce((res,ele)=>{
//     if(ele>res)
//     {
//         return ele;
//     }
//     else
//     {
//         return res;
//     }
// })

// console.log(maxNum);

