require('dotenv').config()
console.log("chai aur code");
console.log("node working perfectly");
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res)=>{
res.send('prabhash.com')
})

app.get('/login' , (req,res)=>{
  res.send('<h1> please login at chai aur code</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
