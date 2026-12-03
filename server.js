import "dotenv/config";
import app from "./src/app.js";
import connectToDB from "./src/config/db.js";


await connectToDB();

app.listen(3004, () => {
    console.log("server is running on port 3004");
});