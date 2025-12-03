import express from 'express'

const app=express();

app.get("/",(req,resp)=>{
  resp.send({"message":"basic api",
    succes:"true"
  })
})




app.listen(3000);