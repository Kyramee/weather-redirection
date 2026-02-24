const express = require('express');
const app = express();
const port = 8080;


app.use((req, res, next) => {
  res.redirect('https://weather.gc.ca/');
});

app.listen(port, () => {
  console.log(`Website running on port ${port}`);
});
