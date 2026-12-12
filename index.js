import  express from "express";
import router from "./route/index.js";
import bodyParser from "body-parser";
import passport from "passport";
import session from "express-session";
import {MongoStore} from "connect-mongo";
import configurePassport from "./config/passportConfig.js";
import methodOverride from "method-override";
import { connectDB } from './config/config.js';


import 'dotenv/config'

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));


app.use(session({
    secret: process.env.SECRET_KEY,
    saveUninitialized: false,
    resave: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URL,
        dbName: process.env.dbName,
        collectionName: 'session',
        ttl: 1000 * 24 * 60 * 60

    }),
    cookie:{
        maxAge: 1000 * 24 * 60 * 60
    },
    name: "car_rental"

}));
app.use(passport.initialize());
app.use(passport.session());
configurePassport(passport);


app.set( 'view engine' , 'ejs' )
app.set( 'views', 'views')
app.use( express.static('public'))
app.use( express.urlencoded({extended:true}) )
app.use( express.json() )

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error('Database connection failed:', err);
    res.status(500).json({
      success: false,
      message: 'Database connection failed',
    });
  }
});

app.use(methodOverride("_method"))

app.use('',router);



app.listen(process.env.PORT || PORT, ()=>{
    console.log(`The server is running on ${PORT}`)
})