let a= document.getElementById("hello");
console.log(a);

a.style.color="blue";
a.style.backgroundColor="yellow";
a.style.margin="3rem";
a.style.fontSize="9rem";
a.innerHTML="geeta university";

// for 1st matching tag
let b= document.querySelector("h1");
console.log(b);

// for all matching tages present in html
let c= document.querySelectorAll("h1");
console.log(c);

let d= document.createElement("img");
d.src="imageofflower.jpeg";

d.style.height ="200px";
d.style.width="200px";
document.body.appendChild(d);