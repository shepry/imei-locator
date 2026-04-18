const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/lookup', (req,res)=>{
  const { imei } = req.body;
  res.json({status:"success", imei, location:"Mock Location (Demo Only)"});
});

app.listen(process.env.PORT || 4000, ()=>{
  console.log("Server running");
});
