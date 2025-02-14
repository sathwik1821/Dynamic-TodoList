let req=prompt("Enter your request");
let tasks=[];
while(req!="quit")
{
    if(req=="list")
    {
        console.log("Heres your list");
        for(let i=0;i<tasks.length;i++)
        {
            console.log(`${i+1} ${tasks[i]}`);
        }

    }

    else if(req=="add")
    {
        console.log("Please enter the task you want to add");
        let task=prompt("Enter your request");
        tasks.push(task);
        console.log("Heres your list");
        for(let i=0;i<tasks.length;i++)
        {
            console.log(`${i+1} ${tasks[i]}`);
        }
    }

    else if(req=="delete")
    {
        console.log("Heres your list");
        for(let i=0;i<tasks.length;i++)
        {
            console.log(`${i+1} ${tasks[i]}`);
        }
        
        let idx=prompt("Enter your task no to be deleted");
        tasks.splice(idx-1,1);

        console.log("Heres your list");
        for(let i=0;i<tasks.length;i++)
        {
            console.log(`${i+1} ${tasks[i]}`);
        }
    }

    else
    {
        console.log("Please enter correct choice");
    }

    req=prompt("Enter your request");
}