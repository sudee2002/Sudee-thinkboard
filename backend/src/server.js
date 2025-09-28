import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from '../middleware/rateLimiter.js';
import cors from 'cors';

dotenv.config();


const app = express();
const PORT = process.env.PORT || 3005;

app.use(cors(
  {origin: 'http://localhost:5173',}
)) ;// to allow cross origin requests from frontend to backend

app.use(express.json());// middleware to parse JSON request bodies(req.body)

app.use(rateLimiter);   


//simple middleware
/*app.use(( req, res, next) => {
  //console.log("we just got a new request");
  console.log(` request method is: ${req.method}    request url is:${req.url}`);
  next();
});
*/
app.use('/api/notes', notesRoutes);
connectDB().then(() => {

  app.listen(PORT, () => {
  console.log('Server is running on port ', PORT);
  });
});



//