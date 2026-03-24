import { Pool } from "@db/postgres";

const config = Deno.env.get("DB_MSBANK_ACCOUNT_SERVICE");
if (!config) {
  console.log(
    "Missing required environment variable: DB_MSBANK_ACCOUNT_SERVICE. Application will be terminated.",
  );
  Deno.exit(1);
}

const pool = new Pool(config, 20);

export default pool;
