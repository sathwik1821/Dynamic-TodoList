// //using reverse
// let arr1=[1,2,3,4];
// console.log(arr1.reverse());
// console.log(arr1);
// //obseve taht reverse modifies orginal arrary


// //using destruring
// let [first,second]=arr1;
// console.log(first);
// console.log(second);


// //using slice to not revrese orginal array;
// let arr2=[5,6,7,8];
// console.log(arr2.slice().reverse());
// console.log(arr2);

// //using forEach method
// let arr3=[1,3,3,5,5,5];
// arr3.forEach((ele)=>{console.log(ele)});
// //wont retunr anything



// //using mao fucniton
// let arr4=[3,5,6,7];
// let double=arr4.map((ele)=>{return ele*2});
// console.log(double);
// //retunrs modified array


// //filter method
// let arr5=[3,5,6,7,9];
// let mulOf3=arr5.filter((ele)=>{return ele%3==0});
// console.log(mulOf3);


// //for every method
// let arr6=[3,6,15,9];
// let allMulOf3=arr6.every((ele)=>{return ele%3==0});
// console.log(allMulOf3);


//reduce
//this method retunr one value from all the retrun values--inimises alll retunr values
let arr7=[4,5,6,7,8];
let res=0;
let val=arr7.reduce((res,ele)=>{return res+ele});
console.log(val);