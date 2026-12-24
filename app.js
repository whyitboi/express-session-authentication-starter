import express from "express";
import session from "express-session";
import pgSession from "connect-pg-simple";
import { router } from "./routes/index.js";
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

/**
 * -------------- PASSPORT AUTHENTICATION ----------------
 */

app.use(passport.session());

/**
 * -------------- ROUTES ----------------
 */

// Imports all of the routes from ./routes/index.js
app.use(router);

/**
 * -------------- SERVER ----------------
 */

// Server listens on http://localhost:3000
app.listen(3000);
