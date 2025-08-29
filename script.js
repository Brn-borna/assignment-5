let arr=[];

function getId(id){
    return document.getElementById(id);
}

// Function For Call His-add
function updateHistory(){
    let parent=getId('history-parent');
    parent.innerHTML=` <div id="history-parent">
                
            </div>`;
    for(let i of arr){
        let div= document.createElement('div');
        div.innerHTML=`
        <div class="flex justify-between bg-[#fafafa] p-[8px] shadow-md rounded-[8px] mt-[10px] items-center">
                    <div>
                        <h1>${i.name}</h1>
                        <p>${i.number}</p>
                    </div>
                    <p>${i.date}</p>
                </div>`;
       parent.appendChild(div); 
    }
}

// counting likes
let likes=document.getElementsByClassName("fa-heart");
let count=0;
for(let i of likes){
    i.addEventListener("click",function(){
        count++;
    getId("total_likes").innerText=count;
         })
}

// emergency
getId("emergency").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("emergency-msg").innerText+" "+getId("emergency-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('emergency-h').innerText,
            number:getId('emergency-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})

// Police 

getId("police").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("police-msg").innerText+" "+getId("police-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('police-h').innerText,
            number:getId('police-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})


// Fire Service

getId("fire").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("fire-msg").innerText+" "+getId("fire-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('fire-h').innerText,
            number:getId('fire-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})

// Ambulance Service

getId("ambulance").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("ambulance-msg").innerText+" "+getId("ambulance-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('ambulance-h').innerText,
            number:getId('ambulance-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})

// Women

getId("women").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("women-msg").innerText+" "+getId("women-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('women-h').innerText,
            number:getId('women-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})

// Anti-corruption

getId("c").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("c-msg").innerText+" "+getId("c-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('c-h').innerText,
            number:getId('c-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})

// Brac

getId("b").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("b-msg").innerText+" "+getId("b-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('b-h').innerText,
            number:getId('b-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})

// railway

getId("r").addEventListener("click",function(){  
    let Total=parseInt(getId("Total-amount").innerText);
    if(Total>0){
        alert("Calling: "+getId("r-msg").innerText+" "+getId("r-num").innerText);
        Total=Total-20;
        getId("Total-amount").innerText=Total;
        let data={
            name:getId('r-h').innerText,
            number:getId('r-num').innerText,
            date: new Date().toLocaleTimeString()
        }
        arr.push(data);
        updateHistory();
    }
    else{
        alert("Insufficient balance");
    }
})


//copy
let count2=0;
getId("emergency-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("emergency-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('emergency-num').innerText);
});

getId("police-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("police-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('police-copy').innerText);
});

getId("fire-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("fire-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('fire-copy').innerText);
});

getId("ambulance-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("ambulance-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('ambulance-copy').innerText);
});

getId("women-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("women-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('women-copy').innerText);
});

getId("c-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("c-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('c-copy').innerText);
});

getId("e-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("e-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('e-copy').innerText);
});

getId("b-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("b-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('b-copy').innerText);
});

getId("r-copy").addEventListener("click",function(){  
        alert("number copied: "+getId("r-num").innerText);
        count2++;
        getId("header-copy").innerText=count2;
        navigator.clipboard.writeText(document.getElementById('r-copy').innerText);
});

// Call history clear
getId('clear').addEventListener('click',function(){
     let parent=getId('history-parent');
     parent.innerHTML=``;
     arr.length=0;
});
