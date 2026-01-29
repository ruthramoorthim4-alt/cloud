const express = require('express');
const app = express();
const db = require('./Db/db'); 

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});


app.get('/', (req, res) => {
  db.query('SELECT 1 + 1 AS solution', (err, results) => {
    if (err) {
      console.error('MySQL query error:', err);
      res.status(500).send('DB Error');
      return;
    }
    res.send('DB Connected! Result: ' + results[0].solution);
  });
});
