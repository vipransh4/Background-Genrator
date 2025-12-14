var css=document.querySelector("h3");
var color1=document.querySelector(".color1");
var color2=document.querySelector(".color2");
var body=document.getElementById("gradient");
var button=document.getElementById("button");

function setGradient(){
	body.style.background="linear-gradient(to right, "+color1.value+" , "+color2.value+" )";

	css.textContent=body.style.background+";"; 
};



function getRandomHex() {
    const letters = "0123456789ABCDEF";
    let color = "#";  
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

button.addEventListener("click",function(){
    color1.value = getRandomHex(); 
    color2.value = getRandomHex();
    setGradient();
});
setGradient();