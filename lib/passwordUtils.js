import bcrypt from "bcryptjs";

// TODO

export async function genPassword(password) {
  return await bcrypt.hash(password, 10);
}
