let h1 = document.querySelector("h1");
let btn = document.querySelector("button");
let div = document.querySelector("div");
btn.addEventListener("click", function(){
    let useColor = getRandomColor();
    h1.innerText = useColor;
    div.style.backgroundColor = useColor;
});

function getRandomColor(){
    let red = Math.floor(Math.random()*255);
    let green = Math.floor(Math.random()*255);
    let blue = Math.floor(Math.random()*255);
    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}