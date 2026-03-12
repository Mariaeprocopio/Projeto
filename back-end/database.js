import postgres from "postgres";
const sql = postgres("postgres://user:user@192.168.1.16:5433/sodi");
export default sql;
