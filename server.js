const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "register.html"));
});


// ================= REGISTER =================

app.post("/register", (req, res) => {

    const { name, email, password } = req.body;

    const filePath = path.join(__dirname, "data", "users.json");

    let users = [];

    if (fs.existsSync(filePath)) {

        const fileData = fs.readFileSync(filePath, "utf8");

        if (fileData) {
            users = JSON.parse(fileData);
        }

    }

    const newUser = {

        id: Date.now(),
        name,
        email,
        password

    };

    users.push(newUser);

    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    res.json({

        message: "Registration Successful!"

    });

});



// ================= LOGIN =================

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const filePath = path.join(__dirname, "data", "users.json");

    let users = [];

    if (fs.existsSync(filePath)) {

        const fileData = fs.readFileSync(filePath, "utf8");

        if (fileData) {
            users = JSON.parse(fileData);
        }

    }

    const user = users.find(

        (u) => u.email === email && u.password === password

    );

    if (user) {

        res.json({

            success: true,
            message: "Login Successful!"

        });

    }

    else {

        res.json({

            success: false,
            message: "Invalid Email or Password!"

        });

    }

});
// ================= SAVE DIARY ENTRY =================

app.post("/diary", (req, res) => {

    const { entry } = req.body;

    const filePath = path.join(__dirname, "data", "diary.json");

    let diary = [];

    if (fs.existsSync(filePath)) {

        const fileData = fs.readFileSync(filePath, "utf8");

        if (fileData) {
            diary = JSON.parse(fileData);
        }

    }

    const newEntry = {

        id: Date.now(),
        entry

    };

    diary.push(newEntry);

    fs.writeFileSync(filePath, JSON.stringify(diary, null, 2));

    res.json({

        message: "Diary Saved Successfully!"

    });

});


// ================= GET ALL ENTRIES =================

app.get("/diary", (req, res) => {

    const filePath = path.join(__dirname, "data", "diary.json");

    if (!fs.existsSync(filePath)) {
        return res.json([]);
    }

    const fileData = fs.readFileSync(filePath, "utf8");

    if (!fileData) {
        return res.json([]);
    }

    const diary = JSON.parse(fileData);

    res.json(diary);

});


// ================= DELETE ENTRY =================

app.delete("/diary/:id", (req, res) => {

    const filePath = path.join(__dirname, "data", "diary.json");

    let diary = [];

    if (fs.existsSync(filePath)) {

        const fileData = fs.readFileSync(filePath, "utf8");

        if (fileData) {
            diary = JSON.parse(fileData);
        }

    }

    diary = diary.filter(item => item.id != req.params.id);

    fs.writeFileSync(filePath, JSON.stringify(diary, null, 2));

    res.json({

        message: "Deleted Successfully!"

    });

});


// ================= START SERVER =================
// ================= EDIT ENTRY =================

app.put("/diary/:id", (req, res) => {

    const { entry } = req.body;

    const filePath = path.join(__dirname, "data", "diary.json");

    let diary = [];

    if (fs.existsSync(filePath)) {

        const fileData = fs.readFileSync(filePath, "utf8");

        if (fileData) {
            diary = JSON.parse(fileData);
        }

    }

    const index = diary.findIndex(item => item.id == req.params.id);

    if (index !== -1) {

        diary[index].entry = entry;

        fs.writeFileSync(filePath, JSON.stringify(diary, null, 2));

        res.json({
            message: "Entry Updated Successfully!"
        });

    } else {

        res.json({
            message: "Entry Not Found!"
        });

    }

});
app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});