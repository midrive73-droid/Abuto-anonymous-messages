import {
addDoc,
collection
}
from
"https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

import { db } from "./firebase.js";

window.sendMessage = async () => {

const message =
document.getElementById("message").value;

if(!message){
alert("Write a message.");
return;
}

try{

await addDoc(
collection(db,"messages"),
{
message:message,
createdAt:new Date()
}
);

document.getElementById("status").innerHTML =
"✅ Message sent!";

document.getElementById("message").value="";

}
catch(error){

document.getElementById("status").innerHTML =
"❌ Failed.";

}

};