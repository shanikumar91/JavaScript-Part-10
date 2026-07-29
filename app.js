// DOM Events : Events are signals that something has occured.(user inputs/actions)
//  1. onclick(when an element is clicked)
//  2. onmouseenter(when mouse enters an element)
// Mouse Events ------------------
    //  let btn = document.querySelector("button");
    //  btn.onclick = function(){
    //     console.log("button was clicked");
    //        alert("Hello");
    //  }

    // function saysHello(){
    //     alert("Hello");
    // }
    // btn.onclick = saysHello;

     //     let btns = document.querySelectorAll("button");
     //     console.log(btns);
     //     for(btn of btns){
     //     btn.onclick = function(){
     //         alert("Hello everyone");
     //     }
     //    }

    // btn.onmouseenter = function(){
    //     console.log("button was mouse entered");
    //  }



// Event Listener : addEventListener 
    // Syntax : element.addEventListener("event", callback)

    // let btn = document.querySelector("button");
    //     btn.addEventListener("click", function(){
    //     alert("Hello");
    //     console.log("Hare krishna");
    // })


    // let btn = document.querySelector("button");
    //     btn.addEventListener("dblclick", function(){
    //     alert("Hello");
    //     console.log("Hare krishna");
    // })


    // For multiple button 
           //     let btns = document.querySelectorAll("button");
           //     for(btn of btns){
           //         btn.addEventListener("mouseenter", function(){
           //         alert("Hello");
           //         console.log("Hare krishna");
           //     });
           //      btn.addEventListener("mouseenter", function(){
           //         alert("Hi");
           //         console.log("Hare Ram");
           //     });
           // }



// Event Listeners for Elements
    //   let p = document.querySelector("p");
    //   p.addEventListener("click", function(){
    //     console.log("Hi");
    //     alert("Hello");
    //   });


// this keyword in Event Listeners  : When this keyword is used in a callback of event handler of something, it refers to that something.
    // let btn = document.querySelector("#btn");
    // btn.addEventListener("click", function(){
    //     // console.log(this);
    //     console.log(this.innerText);
    //     this.style.backgroundColor = "green";
    // });

    // // this keyword for multiple elements 
    //     let h2 = document.querySelector("h2");
    //     let btn = document.querySelector("#btn");
    //     let p = document.querySelector("p");
    //     function changeColor(){
    //         console.log(this.innerText);
    //         this.style.backgroundColor = "blue";
    //     }
    //     h2.addEventListener("click", changeColor);
    //     btn.addEventListener("click", changeColor);
    //     p.addEventListener("click", changeColor);


        // let btn = document.querySelector("button");
        // btn.addEventListener("click", function(){
        //     console.log("button clicked");
        // })


        let btn = document.querySelector("button");
        // event ek bydefault argument hai  or iska naam hum kuch bhi rakhe sakte hai
        // btn.addEventListener("click", function(event){
        //     console.log("button clicked");
        //     console.log(event)
        // });


        // btn.addEventListener("dblclick", function(event){
        //     console.log("button clicked");
        //     console.log(event)
        // });



// Keyboard Events ------------------
        // let input = document.querySelector("input");

        //  input.addEventListener("keyup", function(event){
        //     console.log(event);
        //     console.log("key was released");
        // });

        // input.addEventListener("keydown", function(){
        //     console.log(event);
        //     console.log("Key = ",event.key);
        //     console.log("Code =",event.code);
        //     console.log("key was pressed");
        // });


        // input.addEventListener("keydown", function(){
        //     console.log("Code =",event.code);
        //     if(event.code == "ArrowUp"){
        //         console.log("character moves forward");
        //     }
        //     else if(event.code == "ArrowDown"){
        //         console.log("character moves backward");
        //     }
        //     else if(event.code == "ArrowLeft"){
        //         console.log("character moves left");
        //     }
        //     else if(event.code == "ArrowRight"){
        //         console.log("character moves right");
        //     }
        // });


        //  input.addEventListener("keypress", function(){
        //     console.log("key was pressed");
        // });



// Form Events 
        // let form = document.querySelector("form");
        // form.addEventListener("submit", function(){
        //     console.log("form submitted");
        //     alert("form submitted");
        // });

   // form mai action ko break karne ke liye hum use karte hai preventDefault() method ka 
        //     let form = document.querySelector("form");
        // form.addEventListener("submit", function(event){
        //     event.preventDefault();
        //     console.log("form submitted");
        //     alert("form submitted");
        // });


// Extracting Form Data
            // let form = document.querySelector("form");
            // form.addEventListener("submit", function(event){
            // event.preventDefault();
            
            // let user = document.querySelector("#user");
            // let pass = document.querySelector("#pass");
        //         let user = this.elements[0];
        //         let pass = this.elements[1];

        //     console.dir(user);
        //     console.dir(pass);
        //     console.log(user.value);
        //     console.log(pass.value);
        //     alert(`Hi, ${user.value}, your password ${pass.value}`);
        // });


// More Events 
        // 1. change event : --> the change event occurs when the value of an element has been changed(only works on <input>, <textarea> and <select> elements).
        //     let form = document.querySelector("form");
        //     form.addEventListener("submit", function(event){
        //     event.preventDefault();
        //     });
        // let user = document.querySelector("#user");
        // user.addEventListener("change", function(){
        //     console.log("input changed");
        //     console.log("final value = ",user.value);
        // });
        // 2. input event : --> The input event fires when the value of an <input>, <textarea>, or <select> element has been changed.
        let form = document.querySelector("form");
            form.addEventListener("submit", function(event){
            event.preventDefault();
            });
        let user = document.querySelector("#user");
        user.addEventListener("input", function(){
            console.log("input changed");
            console.log("final value = ",user.value);
        });
     