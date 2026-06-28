function sendWhatsApp(){

let name=document.getElementById("name").value;

let phone=document.getElementById("phone").value;

let address=document.getElementById("address").value;

let service=document.getElementById("service").value;

if(name=="" || phone=="" || address==""){

alert("Please fill all fields.");

return;

}

let message=`🧺 DHOBICART BOOKING

Name : ${name}

Phone : ${phone}

Address : ${address}

Service : ${service}`;

window.open(
`https://wa.me/919555359607?text=${encodeURIComponent(message)}`,
"_blank"
);

}