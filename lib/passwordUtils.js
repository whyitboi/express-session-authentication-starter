import bcrypt from "bcryptjs";

export async function genPassword(password) {
  return await bcrypt.hash(password, 10);
}
