import { Router } from "express";
import * as indexController from "../controllers/indexController.js";

export const indexRouter = Router();
/**
 * -------------- POST ROUTES ----------------
 */

indexRouter.post("/login", indexController.postLogin);

indexRouter.post("/register", indexController.postRegister);

/**
 * -------------- GET ROUTES ----------------
 */
indexRouter.get("/", indexController.getHome);

// When you visit http://localhost:3000/login, you will see "Login Page"

indexRouter.get("/login", indexController.getLogin);

// When you visit http://localhost:3000/register, you will see "Register Page"
indexRouter.get("/register", indexController.getRegister);

/**
 * Lookup how to authenticate users on routes with Local Strategy
 * Google Search: "How to use Express Passport Local Strategy"
 *
 * Also, look up what behaviour express session has without a maxage set
 */
/*router.get("/protected-route", (req, res, next) => {
  // This is how you check if a user is authenticated and protect a route.  You could turn this into a custom middleware to make it less redundant
  if (req.isAuthenticated()) {
    res.send(
      '<h1>You are authenticated</h1><p><a href="/logout">Logout and reload</a></p>',
    );
  } else {
    res.send(
      '<h1>You are not authenticated</h1><p><a href="/login">Login</a></p>',
    );
  }
});*/

// Visiting this route logs the user out
indexRouter.get("/logout", indexController.getLogout);
