// Required packages
const express = require('express');
const {google} = require('googleapis');
const path = require('path');
const queryString = require('querystring');
const url = require('url');

// Server variables
const app = express();
const PORT = process.env.PORT || 5000;

// Custom route variable
const directory = require('./api/routes/directory');

//Custom route
app.use('/api/directory', directory);

// Check if API is online
app.get('/', async(req, res, next) => {
  const docs = await { message: 'API Server online' };
  return res.status(200).send(docs);
});

app.listen(PORT, () => console.log(`Application is listening on port: ${PORT}`));