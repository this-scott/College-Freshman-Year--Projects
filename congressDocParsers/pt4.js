const { MongoClient } = require('mongodb');
const uri = "mongodb+srv://@cbase.mymdl.mongodb.net/myFirstDatabase?retryWrites=true&w=majority";
const client = new MongoClient(uri);

const dbName ="Test";

async function run() {
    try {
        await client.connect();
        const db = client.db(dbName);

        const col = db.collection("test");

        let document = {
            
        }

        const p = await col.insertOne(document);
        const myDoc = await col.findOne;
        console.log(myDoc);
    } catch (err){
        console.log(err.stack);
    }

    finally {
        await client.close();
    }   
}

run().catch(console.dir);