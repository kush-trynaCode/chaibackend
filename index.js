const { log } = require('console')
require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const githubData = {
  "login": "kush-trynaCode",
  "id": 229079229,
  "node_id": "U_kgDODad4vQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/229079229?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/kush-trynaCode",
  "html_url": "https://github.com/kush-trynaCode",
  "followers_url": "https://api.github.com/users/kush-trynaCode/followers",
  "following_url": "https://api.github.com/users/kush-trynaCode/following{/other_user}",
  "gists_url": "https://api.github.com/users/kush-trynaCode/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/kush-trynaCode/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/kush-trynaCode/subscriptions",
  "organizations_url": "https://api.github.com/users/kush-trynaCode/orgs",
  "repos_url": "https://api.github.com/users/kush-trynaCode/repos",
  "events_url": "https://api.github.com/users/kush-trynaCode/events{/privacy}",
  "received_events_url": "https://api.github.com/users/kush-trynaCode/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 1,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-08-28T07:14:15Z",
  "updated_at": "2025-08-28T07:14:31Z"
}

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

app.get('/github' , (req , res) => {
    res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})


