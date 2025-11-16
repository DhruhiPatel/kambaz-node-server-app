import express from 'express';
import cors from "cors";

import db from "./Kambaz/Database/index.js";
import UserRoutes from "./Kambaz/Users/routes.js";

import Hello from "./Hello.js"
import Lab5 from "./Lab5/index.js";

const app = express()
app.use(cors());  
UserRoutes(app, db);

app.use(express.json());
Lab5(app);
Hello(app)
app.listen(process.env.PORT || 4000)

