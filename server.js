const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

app.post("/chat", (req, res) => {

    const message = req.body.message;

    console.log(message);

    res.json({
        reply: "Hello from the server!"
    });

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});