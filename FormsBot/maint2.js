const { google } = require('googleapis');
const express = require('express')
const app = express();

const sheets = google.sheets('v4');
const spreadsheetId = "";

async function main() {
    const authClient = await authorize();
    const request = {
        spreadsheetId: spreadsheetId,
        range: 'Form Responses 1!B2:C4',
        auth: authClient,
    };

    try {
        let response =  await sheets.spreadsheets.values.get(request);
        console.log(response);
    } catch (err) {
        console.error(err);
    }
}
main();

async function authorize() {
    
    let auth = new google.auth.GoogleAuth({
        keyFile: "",
        scopes: "https://www.googleapis.com/auth/spreadsheets",
    });

    const authClient = auth.getClient;

    if (authClient == null) {
        throw Error('authentication failed');
    }

    return authClient;
}
