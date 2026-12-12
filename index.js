import 'dotenv/config';
import express from 'express';
import router from './route/index.js';
import passport from 'passport';
import session from 'express-session';
import { MongoStore } from 'connect-mongo';
import configurePassport from './config/passportConfig.js';
import methodOverride from 'method-override';
import { connectDB } from './config/config.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Required on Vercel so session cookies survive HTTPS redirects (like Chapa callbacks)
app.set('trust proxy', 1);
app.set('view engine', 'ejs');
app.set('views', 'views');

// Serve static assets before DB middleware
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));

// 1. Connect to MongoDB BEFORE session & passport run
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

// 2. Session & Passport run only after DB is ready
app.use(
  session({
    secret: process.env.SECRET_KEY,
    saveUninitialized: false,
    resave: false,
    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URL,
      dbName: process.env.dbName,
      collectionName: 'session',
      ttl: 24 * 60 * 60, // seconds (1 day)
    }),
    cookie: {
      maxAge: 1000 * 24 * 60 * 60, // milliseconds (1 day)
      secure: Boolean(process.env.VERCEL),
      sameSite: 'lax',
    },
    name: 'car_rental',
  })
);

app.use(passport.initialize());
app.use(passport.session());
configurePassport(passport);

// 3. Routes
app.use('', router);

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`The server is running on ${PORT}`);
  });
}

export default app;