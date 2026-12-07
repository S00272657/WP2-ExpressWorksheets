import express, { Application, Request, Response} from "express" ; 
import carRoutes from './routes/cars';
import { logRoute } from "./middleware/log.middleware";
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import cors from 'cors';
import { errorHandler } from "./middleware/error.middleware";
import authRoutes from './routes/auth';
import cookieParser from "cookie-parser";

//const PORT = env.port
 
// ... the rest of app.ts

export const app: Application = express();   

//Special code to add a delay - remove later
//app.use((_req, _res, next) => setTimeout(next, 2000));


app.use(cors( {origin: 'http://localhost:4200',   
    credentials: true}));
app.use(express.json());
app.use(cookieParser());

app.use(
'/api-docs',
swaggerUi.serve,
swaggerUi.setup(swaggerSpec)
)

app.use('/api/v1/auth', authRoutes, errorHandler);

// telling application to use this router
//any request to /api/v1/cars will be sent to the appropriate router.
app.use('/api/v1/cars', logRoute, carRoutes, errorHandler);
//for auth add: authenticateKey



//routes
app.get("/pong", (_req : Request, _res: Response) => {
    console.log("Received request to /pong");
    throw new Error("Simulated error in /pong route");
});

app.get("/pung", async (_req : Request, _res: Response) => {
    console.log("Received request to /pung");
     throw new Error("Simulated error in /pung route");
});

app.get("/ping", async (_req : Request, res: Response) => { 

    res.json({ 

    message: "hello from Dominik" 

    }); 

}); 

app.get('/bananas', async (_req : Request, res: Response) => { 

    res.json({ 

    message: "this is bananas", 

    }); 

});

app.get('/hello', async (_req : Request, res: Response) => { 

    res.json({ 

    message: "this is my own route", 

    }); 

});



// const startServer = async () => {
//   await connectDB();

//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });

// };

// startServer();



 
// app.listen(PORT, () => { 

// console.log("Server is running on port", PORT); 

// }); 