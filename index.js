const { log } = require('console')
require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/' , (req,res) => {
    console.log("Kush here");
    res.send("Kush here");
})

app.get('/login' , (req,res) => {
    console.log("<h1>Login to my backend</h1>");
    res.send("<h1>Login to my backend</h1>");
})

app.get('/twitter' , (req,res) => {
    console.log("<h2>kushTrynaCodedotcom</h2>");
    res.send("<h2>kushTrynaCodedotcom</h2>");
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
