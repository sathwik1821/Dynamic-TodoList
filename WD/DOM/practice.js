let p1=document.createElement('p');
p1.innerText="Hey there iam Red";
p1.style.color="red";

let obj=document.querySelector("body");
obj.appendChild(p1);


let h3=document.createElement('h3');
h3.innerText="Hey iam blue";
h3.style.color="blue";
obj.appendChild(h3);


let divv=document.createElement('div');
divv.style.border="1px solid black";
divv.style.backgroundColor="pink";

let h1d=document.createElement('h1');
h1d.innerText="Hey iam in div";
divv.appendChild(h1d);

let p1d=document.createElement('p');
p1d.innerText="Hey there iam in div";
divv.appendChild(p1d);

obj.appendChild(divv);
