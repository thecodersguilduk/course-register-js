// npm run reset-db: throw away your changes and rebuild register.db from Part 10's SQL files
import { openDatabase } from "./db.js";

openDatabase({ fresh: true }).close();
