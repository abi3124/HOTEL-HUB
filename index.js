let buttons = document.querySelectorAll(".book-btn");

buttons.forEach(function(btn){

btn.addEventListener("click", function(){

let name = this.getAttribute("data-name");
let img = this.getAttribute("data-img");

localStorage.setItem("hotelName", name);
localStorage.setItem("hotelImg", img);

window.location.href = "book.html";

});

});