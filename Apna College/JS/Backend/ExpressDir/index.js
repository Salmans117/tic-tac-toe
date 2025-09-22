const express = require("express");
const app = express();

//console.dir(app);

let port = 3000; //8080

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
});

// app.use((req, res) => {
//     //console.log(req);
//     console.log("request received");
//     //res.send("This is a basic Reponse");
//     // res.send({
//     //     name: "apple",
//     //     color: "red"
//     // });
//     let code = "<h1>Fruits</h1> <ul><li>Apple</li><li>Orange</li></ul>"
//     res.send(code);
// });

app.get("/",(req, res) => {
    res.send("Hello! I am root path");
});

app.get("/:username/:id",(req, res) => {
    let {username, id} = req.params;
    let htmlStr = `<h1>Welcome to page of @${username}.</h1>`
    res.send(htmlStr);
});

app.get("/search", (req, res) => {
    let {q} = req.query;
    if(!q){
            res.send(`<h1>Nothing Searched</h1>`);

    }
    res.send(`<h1>Search results for query: ${q}</h1>`);
});

// app.get("/apple",(req, res) => {
//     res.send("YOu contacted apple path");
// });

// app.get("/orange",(req, res) => {
//     res.send("YOu contacted orange path");
// });

// // app.get("/*", (req,res) => {
// //     res.send("this path does not exist");
// // });
// app.post("/",(req, res) => {
//     res.send("YOu sent post request to root");
// });
