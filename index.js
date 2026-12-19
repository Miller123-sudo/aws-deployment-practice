const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "hi, aws deployment. v2",
  });
});

app.listen(8000, () => {
  console.log(`app running on poer 8000`);
});
