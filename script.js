let btn = document.getElementsByClassName("btn");
let dis = document.getElementById("dis");

let str = ""

for (let button of btn) {
    button.onclick = function(){
        if (button.textContent == "AC") {
            str = ""
            dis.value=str
        } else if (button.textContent == "C") {
            str=str.substring(0,str.length-1)
            dis.value=str
        } else if (button.textContent == "=") {
            str=eval(str)
            dis.value=str
        } else{
            str+=button.textContent;
            dis.value=str
        }
    }
};

document.addEventListener("keydown", function(e){
    let key = e.key;
    if("0123456789.+-*/%".includes(key)){
        str+=key;
        dis.value=str;
    }
    if(key=="Enter"){
        str = eval(str);
        dis.value=str;
    }
    if(key=="Backspace"){
        str=str.substring(0,str.length-1)
        dis.value=str
    }
});
