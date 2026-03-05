async function send(){

let input = document.getElementById("userInput").value;

let chat = document.getElementById("chat");

chat.innerHTML += "<div class='message'><b>You:</b> "+input+"</div>";

try{

let response = await fetch("http://127.0.0.1:1234/v1/chat/completions",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
model:"llama-3.2-3b-instruct",
messages:[
{
role:"user",
content:input
}
],
temperature:0.7
})

});

let data = await response.json();

let reply = data.choices[0].message.content;

chat.innerHTML += "<div class='message'><b>Robin AI:</b> "+reply+"</div>";

}catch(error){

chat.innerHTML += "<div class='message'>Error connecting to AI</div>";

}

document.getElementById("userInput").value="";

}
