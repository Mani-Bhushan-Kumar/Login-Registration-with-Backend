const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const employeeModel = require('./models/employeeModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');

const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));
app.use(cookieParser());

mongoose.connect('mongodb://127.0.0.1:27017/employee')
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    });

app.post('/register', (req, res) => {
    const {name, email, password} = req.body;
    bcrypt.hash(password, 10)
    .then(hash =>{
        employeeModel.create({ name, email, password: hash })
        .then(employees => res.json(employees))
        .catch(err => res.json(err));
    }).catch(err => console.log(err.message))
    
});

const verifyUser = (req, res, next) => {
    const token = req.cookies.token; // ✅ fixed
    if (!token) {
        return res.status(401).json("You are not authenticated");
    }

    jwt.verify(token, "jwt-secret-key", (err, decoded) => {
        if (err) {
            return res.status(403).json("Invalid token");
        }
        req.email = decoded.email; // optional
        next(); // ✅ allow request to continue
    });
};

app.get('/home', verifyUser, (req, res) => {
    res.json("Success");
})

app.post('/login', (req, res) => {
    const { email, password } = req.body;

    employeeModel.findOne({ email })
        .then(user => {
            if (!user) {
                return res.json("No record existed");
            }

            bcrypt.compare(password, user.password)
                .then(match => {
                    if (match) {
                        const token = jwt.sign({email: user.email}, "jwt-secret-key", {expiresIn: "1d"})
                        res.cookie("token", token, {
                            httpOnly: true,
                            secure: false,   // set to true if using https
                            sameSite: "lax"  // or "none" if frontend is on a different domain with https
                        });

                        res.json("Success");
                    } else {
                        res.json("The password is incorrect");
                    }
                });
        })
        .catch(err => res.status(400).json({ error: err.message }));
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});