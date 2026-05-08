const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());

let liveData = {
  action: "",
  value: ""
};

app.use(express.static(__dirname));

app.get("/", (req,res)=>{
  res.sendFile(path.join(__dirname,"index.html"));
});

app.get("/dashboard", (req,res)=>{
  res.sendFile(path.join(__dirname,"dashboard.html"));
});

app.post("/save",(req,res)=>{

  const { action, value } = req.body;

  // لو النتيجة = متتمسحش
  if(action === "result"){
    liveData = {
      action,
      value
    };

    return res.json({
      success:true
    });
  }

  liveData = {
    action,
    value
  };

  res.json({
    success:true
  });
});

app.get("/data",(req,res)=>{
  res.json(liveData);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=>{
  console.log("Server running on port " + PORT);
});
