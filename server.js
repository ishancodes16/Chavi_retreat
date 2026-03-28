const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

let bookings = []; // temporary database

// SAVE BOOKING
app.post("/book", (req, res) => {

    const { room, checkin, checkout } = req.body;

    // CHECK AVAILABILITY
    for(let b of bookings){
        if(
            (checkin >= b.checkin && checkin < b.checkout) ||
            (checkout > b.checkin && checkout <= b.checkout)
        ){
            return res.json({ success: false, message: "Not available" });
        }
    }

    bookings.push({ room, checkin, checkout });

    res.json({ success: true });
});

// GET BOOKINGS
app.get("/bookings", (req, res) => {
    res.json(bookings);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});