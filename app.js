import express from "express";
import session from "express-session";
import pgSession from "connect-pg-simple";
import { indexRouter } from "./routes/indexRouter.js";
import "./config/passport.js";
import { pool } from "./config/database.js";
import path from "node:path";
import passport from "passport";

const sessionStore = pgSession(session);
// Need to import the entire Passport config module so app.js knows about it
//import "./config/passport";

/**
 * -------------- GENERAL SETUP ----------------
 */

// Create the Express application
const app = express();

app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

/**
 * -------------- SESSION SETUP ----------------
 */

app.use(
  session({
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    store: new sessionStore({ pool, createTableIfMissing: true }),
    cookie: { maxAge: 1000 * 60 * 60 }, //1 hr cookie
  }),
);
app.locals.links = [
  { text: "Home", href: "/" },
  { text: "Login", href: "/login" },
  { text: "Register", href: "/register" },
];

/**
 * -------------- PASSPORT AUTHENTICATION ----------------
 */

app.use(passport.session());

//set user name
app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

/**
 * -------------- ROUTES ----------------
 */

// Imports all of the routes from ./routes/index.js
app.use(indexRouter);

/**
 * -------------- SERVER ----------------
 */

// Server listens on http://localhost:3000
app.listen(3000);
