const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const app =express();
const path = require("path");
const methodOverride = require("method-override");
const { v4: uuidv4 } = require("uuid");

app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));      //to pass data from form
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'delta_app',
  password: 'Salman@117'
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(), // before version 9.1.0, use userName()
    faker.internet.email(),
    faker.internet.password()
  ];
};

// Inserting New Data

// let q ="INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";
// let user = ["123","123_newuser", "abc@gmail.com", "abc"];

// let q ="INSERT INTO user (id, username, email, password) VALUES ?";
// let users = [
//     ["123a","123_newusera", "abc@gmail.coma", "abca"],
//     ["123b","123_newuserb", "abc@gmail.comb", "abcb"]
// ];

// let q = "INSERT INTO user (id, username, email, password) VALUES ?";
// let data = [];
// for(let i=0; i<100; i++){
//     data.push(getRandomUser());     // 100 fake users
// }

// try{
//     connection.query(q, [data], (err, result) => {
//         if(err) throw err;
//         console.log(result);
//     });
// } catch(err){
//     console.log(err);
// }

// connection.end();

// let q ="SHOW TABLES";

// try{
//     connection.query(q ,(err, result) => {
//         if(err) throw err;
//         console.log(result);
//         console.log(result.length);
//         console.log(result[0]);
//         console.log(result[1]);
//     });
// } catch(err){
//     console.log(err);
// }

// connection.end();

// let getRandomUser = () => {
//   return {
//     id: faker.string.uuid(),
//     username: faker.internet.username(), // before version 9.1.0, use userName()
//     email: faker.internet.email(),
//     password: faker.internet.password()
//   };
// };


// console.log(getRandomUser());


//Home Route
app.get("/", (req, res) => {
    let q = `SELECT COUNT(*) FROM user`;
    try{
      connection.query(q ,(err, result) => {
        if(err) throw err;
        let count = result[0]["COUNT(*)"];     //result[0].key
        res.render("home.ejs", {count});

    });
  } catch(err){
    console.log(err);
    res.send("some error in DB");
  }
});

//Show Route
app.get("/user", (req, res) => {
  let q = `Select * FROM user`;

  try{
      connection.query(q ,(err, users) => {
        if(err) throw err;
        res.render("showusers.ejs",{users});
    });
  } catch(err){
    console.log(err);
    res.send("some error in DB");
  }
});

//Edit Route
app.get("/user/:id/edit", (req, res) => {
  let {id} = req.params;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
      connection.query(q ,(err, result) => {
        if(err) throw err;
        let user = result[0];
        res.render("edit.ejs", {user});
    });
  } catch(err){
    console.log(err);
    res.send("some error in DB");
  }
});

//UPDATE (DB) Route
app.patch("/user/:id", (req, res) => {
  let {id} = req.params;
  let {password: formPass, username: newUsername} = req.body;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
      connection.query(q ,(err, result) => {
        if(err) throw err;
        let user = result[0];
        if(formPass != user.password) {
          res.send("WRONG password");
        } else{
          let q2 = `UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
          connection.query(q2, (err, result) => {
            if(err) throw err;
            res.redirect("/user");
          });
        }
    });
  } catch(err){
    console.log(err);
    res.send("some error in DB");
  }
});

//DELETE user from DB
app.delete("/user/:id", (req, res) => {
  let {id} = req.params;
  let {password} = req.body;
  let q = `SELECT * FROM user WHERE id='${id}'`;
  try{
      connection.query(q ,(err, result) => {
        if(err) throw err;
        let user = result[0];
        if(user.password != password) {
          res.send("WRONG password");
        } else{
          let q2 = `DELETE FROM user WHERE id='${id}'`;
          connection.query(q2, (err, result) => {
            if(err) throw err;
            else{
              console.log(result);
              console.log("deleted");
              res.redirect("/user");
            }
          });
        }
    });
  } catch(err){
    res.send("some error in DB");
  }
});

app.listen("8080", () => {
    console.log("server is listening to port 8080");
});