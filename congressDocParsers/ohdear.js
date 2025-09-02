const fs = require('fs');
const xml2js = require('xml2js');
const https = require('https');
const parser = new xml2js.Parser();

//gets pdfs from disclosure website
var data = "";
var ids = [];
var types = [];
let xml = fs.readFileSync("2020FD.xml", "utf8");
parser.parseString(xml, function(error, result) {
    if(error === null) {
        console.log(result['FinancialDisclosure']['Member'][3]['DocID']);
        for (let i = 0; i < result['FinancialDisclosure']['Member'].length; i++) {
            if(result['FinancialDisclosure']['Member'][i]['FilingType'][0]=="P"){
                let file = fs.createWriteStream("pd20/P/"+result['FinancialDisclosure']['Member'][i]['DocID'][0]+".pdf");
                let request = https.get("https://disclosures-clerk.house.gov/public_disc/ptr-pdfs/2020/"+result['FinancialDisclosure']['Member'][i]['DocID'][0]+".pdf", function(response) {
                    response.pipe(file);
                });
            } else {
                let file = fs.createWriteStream("pd20/"+result['FinancialDisclosure']['Member'][i]['FilingType'][0]+"/"+result['FinancialDisclosure']['Member'][i]['DocID'][0]+".pdf");
                let request = https.get("https://disclosures-clerk.house.gov/public_disc/financial-pdfs/2020/"+result['FinancialDisclosure']['Member'][i]['DocID'][0]+".pdf", function(response) {
                    response.pipe(file);
                });
            }
            
            ids[i] = result['FinancialDisclosure']['Member'][i]['DocID'][0];
            types[i] = result['FinancialDisclosure']['Member'][i]['FilingType'][0];
        }
    }
    else {
        console.log(error);
    }
});

console.log(ids + "\n" + types);