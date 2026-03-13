function Init() {
    let n1 = Number(document.getElementById ("num1").value);
    let n2 = Number(document.getElementById ("num2").value);
    
    let result = Mitjana(n1, n2);
    
    document.getElementById("resultat").innerHTML = result;
    
}

function Mitjana(x,y) {
    return (x + y) / 2;
}