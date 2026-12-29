// import "./configs/instrument.mjs";
// import "dotenv/config";
// import express, { Request, Response } from 'express';
// import cors from "cors";
// import { clerkMiddleware } from '@clerk/express'
// import clerkWebhooks from "./controllers/clerk.js";
// import * as Sentry from "@sentry/node"
// import userRouter from "./routes/userRoutes.js";
// import projectRouter from "./routes/projectRoutes.js";


// const app = express();
// const Port = process.env.PORT || 5000;

// // Middleware
// app.use(cors())

// app.post('/api/clerk', express.raw({ type: 'application/json' }), clerkWebhooks)
// app.use(express.json());
// app.use(clerkMiddleware())




// app.get('/', (req: Request, res: Response) => {
//     res.send('Server is Live!');
// });

// //chatgpt
// app.get('/api/clerk-test', (req: Request, res: Response) => {
//     console.log("✅ TEST ROUTE HIT");
//     res.send("Working");
// });


// app.get("/debug-sentry", function mainHandler(req, res) {
//   throw new Error("My first Sentry error!");
// });

// app.use('/api/user', userRouter)
// app.use('/api/project', projectRouter)

// // The error handler must be registered before any other error middleware and after all controllers
// Sentry.setupExpressErrorHandler(app);


// app.listen(Port, () => {
//     console.log(`Server is running at http://localhost:${Port}`);
// });



//chatgpt
import "./configs/instrument.mjs";
import "dotenv/config";
import express, { Request, Response } from 'express';
import cors from "cors";
import { clerkMiddleware } from '@clerk/express'
import clerkWebhooks from "./controllers/clerk.js";
import * as Sentry from "@sentry/node"
import userRouter from "./routes/userRoutes.js";
import projectRouter from "./routes/projectRoutes.js";

const app = express();
const Port = process.env.PORT || 5000;

// Middleware
app.use(cors());

// TEST GET ROUTE FOR CLERK
app.get('/api/clerk', (req: Request, res: Response) => {
    console.log("🔥 CLERK GET HIT");
    res.send("Webhook Route Working");
});

// WEBHOOK POST ROUTE
app.post(
  '/api/clerk',
  express.raw({ type: 'application/json' }),
  (req, res, next) => {
    console.log("🔥 /api/clerk HIT");
    next();
  },
  clerkWebhooks
);

app.use(express.json());
app.use(clerkMiddleware());

app.get('/', (req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.get('/api/clerk-test', (req: Request, res: Response) => {
    console.log("✅ TEST ROUTE HIT");
    res.send("Working");
});

app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

app.use('/api/user', userRouter);
app.use('/api/project', projectRouter);

Sentry.setupExpressErrorHandler(app);

app.listen(Port, () => {
    console.log(`🚀 Server is running at http://localhost:${Port}`);
});