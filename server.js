
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>My First Website</title>
        </head>
        <body style="text-align:center;
        margin-top:100px;
        font-family:Arial;
        background-color:lightblue;">

            <h1>Welcome to My Website!</h1>
            <h2>Node.js Cloud Deployment</h2>
            <p>Website successfully running!</p>

        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
});
