const button = document.querySelector("button");
button.addEventListener('click',function(e){
    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);
    if(!height || !weight)
    {
        alert('invalid Input');
        return;
    }
    else{
        document.getElementById("ans").innerText = (weight/(height*height)*10000).toFixed(2);
        document.getElementById("calc").style.visibility="";
    }
});
