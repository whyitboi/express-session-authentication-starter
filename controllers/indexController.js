import { validationResult, matchedData, body } from "express-validator";
import { pool } from "../config/database.js";
import passport from "passport";
import { genPassword } from "../lib/passwordUtils.js";

const validateUser = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("Username cannot be blank")
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be 3-20 characters"),
  body("password")
    .notEmpty()
    .withMessage("Password cannot be blank")
    .isStrongPassword()
    .withMessage(
      "Password needs at least 8 characters, with an uppercase letter, lowercaser letter, a number and a symbol",
    ),
];
export const requireAuth = (req, res, next) => {
  if (req.isAuthnticated()) return next();
  res.redirect("/login");
};

export const getHome = (req, res) => {
  const page = req.app.locals.links.find((link) => link.href === "/");
  res.render("index", { title: page.text });
};

export const getLogin = (req, res) => {
  const page = req.app.locals.links.find((link) => link.text === "Login");

  //read passport messages then clear them
  const messages = req.session.messages ?? [];
  req.session.messages = [];

  res.render("login", { title: page.text, messages });
};

export const postLogin = [
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login",
    failureMessage: true,
  }),
];

export const getLogout = (req, res) => {
  req.logout((error) => {
    if (error) return next(error);
    res.redirect("/");
  });
};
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
      return res.status(400).render("register", {
        title: page.text,
        formData: { username: req.body.username },
        errors: errors.array(),
      });
    }

    const user = matchedData(req);
    const hashedPassword = await genPassword(user.password);

    try {
      await pool.query(
        "INSERT INTO users (username, password) VALUES ($1, $2)",
        [user.username, hashedPassword],
      );
    } catch (error) {
      if (error.code === "23505") {
        return res.status(409).render("register", {
          title: page.text,
          errors: [{ msg: "Username already taken" }],
        });
      }
      throw error;
    }
    res.redirect("/login");
  },
];
