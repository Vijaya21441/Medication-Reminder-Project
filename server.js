const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(express.json());
app.use(cors());

// 🔗 MongoDB
mongoose.connect("mongodb://Vijaya21441:21September2004@ac-a8rr7iu-shard-00-00.nzsqvn3.mongodb.net:27017,ac-a8rr7iu-shard-00-01.nzsqvn3.mongodb.net:27017,ac-a8rr7iu-shard-00-02.nzsqvn3.mongodb.net:27017/medapp?ssl=true&replicaSet=atlas-qvbwvy-shard-0&authSource=admin&retryWrites=true&w=majority")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// 🧠 User Schema
const UserSchema = new mongoose.Schema({
    email: String,
    password: String
});

const User = mongoose.model("User", UserSchema);

// 🏠 Home Route
app.get("/", (req, res) => {
    res.send("Server is running 🚀");
});

// 🔐 SIGNUP
app.post("/api/auth/signup", async (req, res) => {
    try {
        const { email, password } = req.body;

        let user = await User.findOne({ email });
        if(user) return res.json({ msg: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        user = new User({ email, password: hashedPassword });
        await user.save();

        res.json({ msg: "Signup successful" });

    } catch (err) {
        res.json({ msg: "Error in signup" });
    }
});

// 🔐 LOGIN
app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        let user = await User.findOne({ email });
        if(!user) return res.json({ msg: "User not found" });

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) return res.json({ msg: "Invalid credentials" });

        const token = jwt.sign({ id: user._id }, "secretkey", { expiresIn: "1d" });

        res.json({ msg: "Login successful", token });

    } catch (err) {
        res.json({ msg: "Error in login" });
    }
});

// 🚀 SERVER START
app.listen(5000, () => console.log("Server running on port 5000"));