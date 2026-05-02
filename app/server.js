import cors from 'cors';  
import helmet from 'helmet';
import morgan from 'morgan';

import express, { json } from 'express'; 
import indexRouter from '../routes/index.route.js'; 

//SETTINGS 
const app = express(); 
app.set('port', 3000);  

//MIDDLEWARES 
app.use(morgan('dev')); 
app.use(helmet()); 
app.use(cors({'origin': '*'})); 
app.use(json()); 

//ROUTES
app.get('/', (req, res) => {
    res.status(200).send({
        msg: 'SERVER RUNNING'
    })
})

app.use('/api', indexRouter); 

export default app; 

