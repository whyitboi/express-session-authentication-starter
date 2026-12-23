import passport from "passport";
import LocalStrategy from "passport-local";
import { pool } from "./database.js";

// const passport = require("passport");
// const LocalStrategy = require("passport-local").Strategy;
// const connection = require("./database");
// const User = connection.models.User;

// TODO:
export const usePass = passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const { rows } = await pool.query(
        "SELECT * FROM users WHERE username = 1$",
        [username],
      );
      const user = rows[0];
      if (!user) {
        return done(null, false, { message: "Invalid user" });
      }
    } catch (error) {
      return done(error);
    }
  }),
);
