const express = require('express');
const {google} = require('googleapis');
const path = require('path');
const queryString = require('querystring');
const url = require('url');
let key = require("");

const router = express.Router();

const scopes = 
['https://www.googleapis.com/auth/spreadsheets'];



router.get('/', async(req, res, next) => {
    const docs = await { message: 'Directory api online' };

    return res.status(200).send(docs);
});

router.post('/', async(req,res,next) => {
    const queryReceived = url.parse(req.url, true);
    const authEmail = "";
    const auth = new google.auth.JWT(
        key.client_email,
        null,
        key.private_key,
        scopes,
        authEmail
    )

    const sheets = await google.sheets({
        version: "v4",
        auth
    });
    sheets.spreadsheets.values.get({
        spreadsheetId: '',
        range: 'Form Responses 1!B2:C5',
    }, (err, res) => {
        if (err) return console.log("API returned error: " + err);
        const rows = res.data.values;
        if (rows.length) {
            console.log('Name, Address:');
            rows.map((row) => {
                console.log(`${row[1]}, ${row[2]}`);
            });
        } else {
            console.log('No data found');
        }
    });
});

module.exports = router;
