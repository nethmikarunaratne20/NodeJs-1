 // Export a function named 'getDate' from the module
module.exports.getDate = function getDate() {
    // Get the current date and time in the timezone "Asia/Colombo" (Sri Lanka Standard Time)
    let dateString = new Date().toLocaleString("en-LK", {timeZone: "Asia/Colombo"});

    //create an object to represent the date and time in the desired format
    let date =  new Date(dateString);
    return date; // Return date object
};
