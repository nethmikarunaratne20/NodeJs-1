 // Import the HTTP module
const http = require('http');

// Import the 'today' module
const today = require('./today');

// Define the request listener function
const requestListener = function (req, res) {
    res.writeHead(200); // Set the status code to 200 (OK)
    
    let dateVal = today.getDate(); // Call the 'getDate' function from the 'today' module to get the current date and time

    //determine the appropriate greeting based on the current time
    let greeting = "";

    if (dateVal.getHours() > 6 && dateVal.getHours() <12){
        greeting = "Good Morning";
    }
    else if (dateVal.getHours() >= 12 && dateVal.getHours() < 16){
        greeting = "Good Afternoon";
    }
    else if (dateVal.getHours() >= 16 && dateVal.getHours() < 19){
        greeting = "Good Evening";
    }
    else if (dateVal.getHours() >= 19 && dateVal.getHours() <= 24){
        greeting = "Good Night";
    }
    else {
        greeting = "You're up late or early!";
    }

    res.end("Hello! " + greeting + "\nThe current date and time in Sri Lanka is: " + dateVal); // Send the response with the greeting and current date and time

};

// Define the port number
const port = 8080;

// Create an HTTP server using the request listener function
const server = http.createServer(requestListener);

// Start the server and listen on the specified port
server.listen(port);
console.log('Server listening on port: ' + port);

