import express from "express";
import {PORT, mongoDBURL} from "./config.js";
import mongoose from 'mongoose';
//import { Book } from "./models/bookModel.js";
import BookRoutes from "./routes/bookRoutes.js";
import cors from 'cors'; 



const app = express();

//adding a miidleware for passing a request GET PUT POST
app.use(express.json());
//app.use(cors({ origin: "http://localhost:5173" }));

//Middleware for handling CORS policy
//Option 1: Allow all origins with default of Cors(*)
app.use(cors());
// Option 2: Allow custom origins
// app.use(
//     cors({
//         origin:'http://localhost:3000',
//         methods:['GET','PUT','POST','DELETE'],
//         allowheaders:['Content-type'],
//     })
// );


app.get('/', (request,response)=>{
    console.log(request);
    return response.status(200).send('Welcome to MERN stack tutorial');
})

app.use('/books',BookRoutes);


mongoose.connect(mongoDBURL)
.then(()=>{
console.log('App connected to the database');
app.listen(PORT, ()=>{
    console.log(`App is listening to the port: ${PORT}`);
});
})
.catch((error)=>{
    console.log(error);
});




