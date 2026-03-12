const http = require("http");

const authController = require("./controllers/authController");
const movieController = require("./controllers/movieController");
const theatreController = require("./controllers/theatreController");
const showController = require("./controllers/showController");
const bookingController = require("./controllers/bookingController");
const reviewController = require("./controllers/reviewController");
const watchlistController = require("./controllers/watchlistController");

const server = http.createServer(function(req,res){

res.setHeader("Content-Type","application/json");
res.setHeader("Access-Control-Allow-Origin","*");
res.setHeader("Access-Control-Allow-Methods","GET, POST, PUT, DELETE, OPTIONS");
res.setHeader("Access-Control-Allow-Headers","Content-Type");


// Handle preflight request
if(req.method === "OPTIONS"){
res.writeHead(200);
res.end();
return;
}


// GET all movies
else if(req.method === "GET" && req.url === "/movies"){
movieController.getMovies(res);
}


// ADD movie
else if(req.method === "POST" && req.url === "/addMovie"){

let body="";

req.on("data",chunk=>{
body+=chunk.toString();
});

req.on("end",()=>{
movieController.addMovie(body,res);
});

}


// DELETE movie
else if(req.method === "DELETE" && req.url.startsWith("/deleteMovie/")){

const id = req.url.split("/")[2];

movieController.deleteMovie(id,res);

}


// TRENDING movies
else if(req.method === "GET" && req.url === "/trendingMovies"){

movieController.getTrendingMovies(res);

}

// Get theatres
else if(req.method === "GET" && req.url === "/theatres"){
    theatreController.getTheatres(res);
}

// Add theatre
else if(req.method === "POST" && req.url === "/addTheatre"){

    let body="";

    req.on("data",chunk=>{
        body += chunk.toString();
    });

    req.on("end",()=>{
        theatreController.addTheatre(body,res);
    });

}

// Get shows
else if(req.method === "GET" && req.url === "/shows"){
    showController.getShows(res);
}

// Add show
else if(req.method === "POST" && req.url === "/addShow"){

    let body="";

    req.on("data",chunk=>{
        body += chunk.toString();
    });

    req.on("end",()=>{
        showController.addShow(body,res);
    });

}

// BOOK ticket
else if(req.method === "POST" && req.url === "/bookTicket"){

let body="";

req.on("data",chunk=>{
body+=chunk.toString();
});

req.on("end",()=>{
bookingController.bookTicket(body,res);
});

}


// GET bookings
else if(req.method === "GET" && req.url === "/bookings"){

bookingController.getBookings(res);

}


// GET seats for a show
else if(req.method === "GET" && req.url.startsWith("/seats/")){

const show_id = req.url.split("/")[2];

bookingController.getSeats(show_id,res);

}


// ADD review
else if(req.method === "POST" && req.url === "/addReview"){

let body="";

req.on("data",chunk=>{
body+=chunk.toString();
});

req.on("end",()=>{
reviewController.addReview(body,res);
});

}


// ADD watchlist
else if(req.method === "POST" && req.url === "/addWatchlist"){

let body="";

req.on("data",chunk=>{
body+=chunk.toString();
});

req.on("end",()=>{
watchlistController.addWatchlist(body,res);
});

}


// GET watchlist
else if(req.method === "GET" && req.url === "/watchlist"){

watchlistController.getWatchlist(res);

}


// REGISTER
else if(req.method === "POST" && req.url === "/register"){

let body = "";

req.on("data", chunk => {
body += chunk.toString();
});

req.on("end", () => {
authController.registerUser(body, res);
});

}


// LOGIN
else if(req.method === "POST" && req.url === "/login"){

let body = "";

req.on("data", chunk => {
body += chunk.toString();
});

req.on("end", () => {
authController.loginUser(body, res);
});

}


// GET all users
else if(req.method === "GET" && req.url === "/users"){
    
authController.getUsers(req,res);

}


// If route not found
else{

res.write("Route not found");
res.end();

}

});


server.listen(5000,function(){

console.log("Server running on port 5000");

});