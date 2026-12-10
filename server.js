// "use strict"
import express from 'express';import cors  from 'cors';import'dotenv/config';import route from './routes/routes.js';

let app = express();
app.use(cors());
app.use(express.json({limit:'10mb'}));


app.use('/api',route)


app.use(function(req,res){res.status(404).json({message:`Not Found Page: ${req.url} 🤣🤣`})});
app.listen(process.env.PORT||8000,()=>{console.log(`http://localhost:${process.env.PORT||8000}`)})