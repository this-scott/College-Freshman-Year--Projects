const {google} = require('googleapis');


let yind = 1;

const scopes = ['https://www.googleapis.com/auth/spreadsheets']

function authorize(callback) {
    const authEmail = ""
    const auth = new google.auth.JWT(
        key.client_email,
        'pkey2.json',
        key.private_key,
        scopes
    )

    callback(auth);
}

function test(auth) {
    const sheets = google.sheets({
        version: "v4",
        auth
    });
    sheets.spreadsheets.values.get({
        spreadsheetId: '',
        range: 'Form Responses 1!B2' + `:B` + yind+10,
    }, (err, res) => {
        if (err) return console.log("API returned error: " + err);
        const rows = res.data.values;
        if (rows.length > yind + 10) {
            console.log("gonna have to run it");
        }
        if (rows.length) {
            console.log('Name, Address:');
            rows.map((row) => {
                console.log(`${row[0]}`);
            });
        } else {
            console.log('No data found');
        }
    });
}

authorize(test)
