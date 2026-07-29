// Question 1. Try out the following events in Event Listener on your own 
        // --> mouseout
        // --> keypress
        // --> Scroll 
        // --> load 
    //  For mouseout 
    let h3 = document.querySelector("h3");
    h3.addEventListener("mouseout",function(){
        console.log("mouse out from text");
    });

    // for keypress
    let inp = document.querySelector("input");
    inp.addEventListener("keypress", function(){
        console.log("key pressed");
    });

    // for Scroll 
    window.addEventListener("scroll", function(){
        console.log("Page scrolled");
    });

    // for load 
    window.addEventListener("load", function(){
        console.log("Page loaded completely");
    });


    // Question 2. Create a button on the page using javascript. Add an event listener to the button that changes the button color to green it is clicked.
    let btn = document.querySelector("button");
    btn.addEventListener("click", function(){
        btn.style.color = "green";
        console.log("button clicked");
    });


    // Question 3. Create an input element on the page with a placeholder "enter your name " and an h2 heading on the page inside HTML 
        let user = document.querySelector("#name1");
        let h2 = document.querySelector("h2");
        user.addEventListener("input", function(){
            h2.innerText = user.value;
            console.log("final value = ",user.value);
        });