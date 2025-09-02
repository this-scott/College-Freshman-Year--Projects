console.log("lmao")

let google = require('googleapis');

// configure a JWT auth client
let jwtClient = new google.Auth.JWT(
    privatekey.client_email,
    null,
    privatekey.private_key,
    ['https://www.googleapis.com/auth/spreadsheets',
     'https://www.googleapis.com/auth/drive',
     'https://www.googleapis.com/auth/calendar']);
//authenticate request
jwtClient.authorize(function (err, tokens) {
if (err) {
console.log(err);
return;
} else {
console.log("Successfully connected!");
}
});

//https://docs.google.com/spreadsheets/d/1IQZRftpsUXEPo7pojYZ_dQA_rhPmSjIKBttj5Hr6Unk/edit?usp=sharing

//Google Sheets API
let spreadsheetId = '';
let sheetName = 'Top Rated TV Shows!A5:B10'
let sheets = google.sheets('v4');
sheets.spreadsheets.values.get({
   auth: jwtClient,
   spreadsheetId: spreadsheetId,
   range: sheetName
}, function (err, response) {
   if (err) {
       console.log('The API returned an error: ' + err);
   } else {
       console.log('Movie list from Google Sheets:');
       for (let row of response.values) {
           console.log('Title [%s]\t\tRating [%s]', row[0], row[1]);
       }
   }
});
