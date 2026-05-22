// DATE & TIME

function updateDateTime(){

const now = new Date();

document.getElementById("datetime").innerHTML =
now.toLocaleString();

}

setInterval(updateDateTime,1000);


// LOGIN FORM POPUP

function loginPopup(){

alert("Thank You");

}
function Popup(){

alert("Massage send successfully");

}