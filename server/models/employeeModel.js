const mongoose = require('mongoose');

// Define the schema (structure) for the employee/user records
const employeeSchema = new mongoose.Schema({
    // Fields for registration
    name: String,
    email: String,
    password: String
});

// Create the model, which maps to the 'employees' collection in MongoDB
// If the collection doesn't exist, Mongoose will create it when the first document is inserted.
const employeeModel = mongoose.model("employees", employeeSchema);

// Export the model so it can be used in the main index.js file
module.exports = employeeModel;