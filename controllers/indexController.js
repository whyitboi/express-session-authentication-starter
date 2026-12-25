import { validationResult, matchedData, body, param } from "express-validator";
import { pool } from "../config/database.js";
import passport from "passport";
import { genPassword } from "../lib/passwordUtils.js";

const validateUserId = [
  param("userId").isInt({ min: 1, max: 2145943 }).toInt(),
];
const validateUser = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username cannot be blank")
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be 3-20 characters"),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("password cannot be blank")
    .isStrongPassword()
    .withMessage("password must be a strong password"),
];

export const getHome = (req, res) => {
  const page = req.app.locals.links.find((link) => link.href === "/");
  res.render("index", { title: page.text });
};

export const getLogin = (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Login");

  res.render("login", { title: page.text });
};

export const postLogin = [
  passport.authenticate("local", {
    successRedirect: "/",
    successMessage: "Successful log in",
    failureRedirect: "/login",
    failureMessage: "Failed login attempt",
  }),
];

export const getRegister = (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Register");

  res.render("register", { title: page.text });
};

export const postRegister = [
  validateUser,
  async (req, res) => {
    const page = req.app.locals.links.find((link) => link.href === "/register");

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("login", {
        title: page.text,
        user: { ...req.body },
        errors: errors.array(),
      });
    }

    const user = matchedData(req);
    const hasedPassword = genPassword(user.password);

    await pool.query("INSERT INTO users (username, password) VALUES ($1, $2)", [
      user.username,
      hasedPassword,
    ]);
    res.redirect("/"); //
  },
];
