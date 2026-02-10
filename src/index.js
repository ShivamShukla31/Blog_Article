import { configDotenv } from 'dotenv'
import app from './app.js'
import connectdb from './db/config.db.js'; 

configDotenv()

const port = process.env.PORT || 3000;

connectdb();

app.listen(port, ()=>{
    console.log(`Server is listening on ${port}`);
})