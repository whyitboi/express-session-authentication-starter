import crypto from "crypto";
import bcrypt from "bcryptjs";
import { pool } from "../config/database.js";

// TODO

export async function genPassword(password) {
  return await bcrypt.hash(password, 10);
}
