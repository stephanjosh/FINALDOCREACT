import express from "express"
import cors from "cors";
import db from "./models/index.js"
import tutorialRoutes from "./routes/tutorial.routes.js";

const app = express();

const corsOptions = {
    origin: "http://localhost:5173",
};

//cors is a middleware whch handles all my authentication
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//simple route(get request here)
app.get("/", (req,res) =>{
    res.json({message: "Welcome to the tutoorial application. "});
});

//Routes
tutorialRoutes(app);

//sync database
db.sequelize.sync().then(() =>{
    console.log("Sync db.")
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () =>{
    console.log(`Server is running on port ${PORT}`)
})

