let input = document.getElementById("inputbox");
let btn = document.getElementById("btn");
let container = document.getElementById("container");


btn.addEventListener("click",()=>{    
    let ilength = input.value.length
     
    if(ilength>18){
        alert("please enter less than 20 characters")
        input.value.innerHTML =""
    }
    else if(ilength==0){
        alert("please enter something")
    }
    else{
        let divtag = document.createElement('div');
        let ptag = document.createElement('p');
        let itag = document.createElement('i');
        divtag.className = "todoitems";
        itag.className = "btn-close";
        itag.addEventListener("click",()=>{
            container.removeChild(divtag);
        })
        ptag.addEventListener("click",()=>{
            ptag.style.textDecoration = "line-through";
        })
        container.appendChild(divtag);
        divtag.appendChild(ptag);
        divtag.appendChild(itag);
        ptag.innerHTML = input.value
    
    }
})

