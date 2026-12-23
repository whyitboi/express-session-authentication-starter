import { Pool } from "pg";

require("dotenv").config();

/**
 * -------------- DATABASE ----------------
 */

/**
 * Connect to Postgres Server using the connection string in the `.env` file.  To implement this, place the following
 * string into the `.env` file
 *
 * DB_STRING=postgresql://<user>:<password>@localhost:27017/database_name
 */

export const pool = new Pool({ connectionString: process.env.DB_STRING });
