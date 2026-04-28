const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());


mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/authDB')
    .then(() => console.log("MongoDB Connected..."))
    .catch(err => console.log("DB Connection Error:", err));

const UserSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});
const User = mongoose.model('User', UserSchema);



app.post('/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        
    
        let userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: "Already registered" });

        const hashedPassword = await bcrypt.hash(password, 10);
        
        const newUser = new User({ email, password: hashedPassword });
        await newUser.save();
        
        res.status(201).json({ message: "Account successfully created" });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
});


app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

       
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User doesnot exist" });

     
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Password is incorrect" });

        
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret123', { expiresIn: '1h' });
        
        res.json({ token, message: "Login Successful!" });
    } catch (err) {
        res.status(500).json({ message: "Issue in login" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));