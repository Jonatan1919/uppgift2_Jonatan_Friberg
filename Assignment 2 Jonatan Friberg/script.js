




let age = 17
vip = false

document.getElementById("enterBtn").addEventListener("click", function() { 



let age = Number(document.getElementById("ageInput").value);

let vip = document.getElementById("VipCheck").checked;

if (vip === true) {
    alert("Welcome in my best VIP customer :)")

}

else if (age >=18) {
    alert("Access granted!")

}

else {
    alert("Access denied!")


}


if (vip === true) {
    document.getElementById("result").textContent 
    = "Welcome in my best VIP customer:)";
}

else if (age >= 18) {
    document.getElementById("result").textContent
    = "Access granted!";
}

else {
    document.getElementById("result").textContent
    = "Access denied!";
}

 



});

