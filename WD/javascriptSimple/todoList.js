let list = JSON.parse(localStorage.getItem("todoList")) || []; 

function addToList()
{

    let task=document.querySelector("#task").value.trim();
    let date=document.querySelector("#taskDate").value;

    if(task=="" || date=="")
    {
        return;
    }

    let val={task,date};
    list.push(val);
    localStorage.setItem("todoList", JSON.stringify(list));
    document.querySelector("#task").value="";
    document.querySelector("#taskDate").value = "";
    showOnScreen();
}

function showOnScreen()
{
    let divObj=document.querySelector("#todoListScreen");
    divObj.textContent = "";
    let fragment = document.createDocumentFragment();
    for(let i=0;i<list.length;i++)
    {
        let {task,date}=list[i];
        let div1 = document.createElement("div");
        div1.innerHTML=`${task}`;

        let div2=document.createElement("div");
        div2.innerHTML=`${date}`;

        let div3=document.createElement("div");
        let button=document.createElement("button");
        button.className="btn btn-warning";
        button.classList.add("btn");
        button.textContent="Delete";
        button.onclick=()=>
        {
            list.splice(i,1);
            localStorage.setItem("todoList", JSON.stringify(list));
            showOnScreen();
            
        }




        div3.appendChild(button);

        fragment.appendChild(div1);
        fragment.appendChild(div2);
        fragment.appendChild(div3);
    }
    divObj.appendChild(fragment);
}


showOnScreen();