import { db } from "./db";

const main = async () => {
  try {
    const result = await db.execute<{ now: Date }>("select now()");
    console.log("Database connect successfully!!");
    console.log(result.rows);
  } catch (error) {
    console.error("Database Connection Failed!!", error);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
