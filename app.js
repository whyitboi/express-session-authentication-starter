import express from "express";
import session from "express-session";
import pgSession from "connect-pg-simple";
import crypto from "crypto";
import routes from "./routes";
import { usePass } from "./config/passport";
// const express = require('express');
// const mongoose = require('mongoose');
// const session = require('express-session');
// var passport = require('passport');
// var crypto = require('crypto');
// var routes = require('./routes');
// const connection = require('./config/database');

// Package documentation - https://www.npmjs.com/package/connect-mongo
//const MongoStore = require("connect-mongo")(session);

const sessionStore = pgSession(session);
// Need to require the entire Passport config module so app.js knows about it
//require("./config/passport");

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

app.use(usePass.session()); //usePass is the passport config instance from passport.js

/**
 * -------------- ROUTES ----------------
 */

// Imports all of the routes from ./routes/index.js
app.use(routes);

/**
 * -------------- SERVER ----------------
 */

// Server listens on http://localhost:3000
app.listen(3000);
