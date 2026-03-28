document.getElementById("bookingForm").addEventListener("submit", function(e){
    e.preventDefault();

    let guests = document.getElementById("guests").value;

    let pricePerHead = 1350;
    let total = guests * pricePerHead;
    let advance = total * 0.3;

    document.getElementById("price").innerHTML =
    "Total: ₹" + total + " | Advance (30%): ₹" + advance;

});

const searchBtn = document.querySelector(".search-bar button");

searchBtn.addEventListener("click", function(){

    let guests = document.querySelector("input[placeholder='Guests']").value;

    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        let price = card.getAttribute("data-price");

        if(guests && price){
            card.style.display = "flex"; // for now always show
        }
    });

});

function bookNow(room, price){

    localStorage.setItem("room", room);
    localStorage.setItem("price", price);

    window.location.href = "booking.html";
}

let room = localStorage.getItem("room");
let price = localStorage.getItem("price");

document.getElementById("roomName").innerText = room;
document.getElementById("roomPrice").innerText = "₹" + price + " per night";

function calculate(){

    let guests = document.getElementById("guests").value;
    let price = localStorage.getItem("price");

    let total = guests * price;
    let advance = total * 0.3;

    document.getElementById("total").innerText =
    "Total: ₹" + total + " | Advance: ₹" + advance;
}