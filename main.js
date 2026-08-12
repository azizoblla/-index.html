
  //counter code
let counters = document.querySelectorAll('.counter');
let counterSection = document.getElementById('counter');
let started = false;
  function startCounter (){//a
if (started) return;
started = true;
 counters.forEach( counter =>{//b
let target = +counter.dataset.target
let count = 0;
let interval = setInterval(()=>{//c
count++;
counter.innerHTML = count;
if (count >= target){
clearInterval(interval)
}



} ,10)//c
 })//b
}//a
let observer = new IntersectionObserver((entries) => { // E

    if (entries[0].isIntersecting) { // F
        startCounter();
    } // F

}); // E


observer.observe(counterSection);


//about section
  let buttons = document.querySelectorAll("#about .buttons button");

let contents = document.querySelectorAll("#about .content1 > div");


buttons.forEach(button => {

    button.addEventListener("click", () => {

        let target;

        if (button.classList.contains("btn1")) {
            target = document.querySelector("#about .who-we-are");
        }

        if (button.classList.contains("btn2")) {
            target = document.querySelector("#about .why-choose-us");
        }

        if (button.classList.contains("btn3")) {
            target = document.querySelector("#about .what-we-offer");
        }


        contents.forEach(content1 => {
            content1.style.display = "none";
        });


        target.style.display = "block";

    });

});

// contact code
const form = document.querySelector("#contact form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const subject = document.querySelector("#subject").value;
    const message = document.querySelector("#message").value;

    const phone = "212613906641";

    const text = `
New Contact Message

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
`;

    const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

    window.open(whatsappURL, "_blank");
    form.reset ();

});

//navbar code
 const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});