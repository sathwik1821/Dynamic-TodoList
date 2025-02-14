
//DOCUMENT SELECTORS
// let objh=document.getElementById("mainHeading");
// objh.innerText="Peter Parker";

// let objp=document.getElementsByClassName("para");
// for(let  i=0;i<objp.length;i++)
// {
//     objp[i].style.backgroundColor="blue";
// }

// let objp1=document.getElementsByTagName("para1");
// objp1.style.color="pink";


// //QUERY SELCTORS
// let obj=document.querySelectorAll(".para");
// for(let i=0;i<obj.length;i++)
// {
//     obj[i].style.backgroundColor="blue";
// }


//manipulation
// let obj=document.querySelector("#para1");
// obj.innerText="hii and byee";


// //class lsit
// let obj=document.querySelector("#para1");
// obj.classList.add("bluee");


//naviagtion




//adding elements to the html using js
let hd2=document.createElement('h2');
hd2.innerText="Iam created using js";

let obj=document.querySelector("#para1");
obj.appendChild(hd2);

let btn=document.createElement('button');
btn.innerText="Click Me!";
hd2.append(btn);
hd2.append("we can add strings also using append fucnitno");