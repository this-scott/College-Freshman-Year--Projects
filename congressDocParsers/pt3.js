const events = require('events');
const fs = require('fs');
const readline = require('readline');

var name = "";
var transactions = [];
var count = 0;

(async function processLineByLine() {
  try {
    const rl = readline.createInterface({
      input: fs.createReadStream('.txt'),
      crlfDelay: Infinity
    });

    rl.on('line', (line) => {
      if(line.startsWith("name:"))
        name = line;
      else if(line.match(/(B: t)/i) != null) {
        rl.close();
        rl.removeAllListeners();
      }
      //FIX: CHECK FOR SALE(CAPITAL GAINS), USE FB AS EXAMPLEttTt
      if(line.search(/ST]/) != -1) {
        //console.log(line);
        f = (line.split("ST]"));
        h = (f[0].match(/\([A-Z]+\)/));
        g = (f[1].match(/(?<!None.+)\$[^ A-z]+/));
        if (g != null) {
          console.log(h+" "+ g);
        }
      }
      //console.log(`Line from file: ${line}`);
    });

    await events.once(rl, 'close');

    console.log('Reading file line by line with readline done.');
    const used = process.memoryUsage().heapUsed / 1024 / 1024;
    console.log(`The script uses approximately ${Math.round(used * 100) / 100} MB`);
    console.log(name);
  } catch (err) {
    console.error(err);
  }
}
)();
