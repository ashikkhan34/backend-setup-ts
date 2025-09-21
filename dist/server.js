import dotenv from "dotenv";
dotenv.config();
import app from './index.js';
// getting-started.js
// const mongoose = require('mongoose');
import mongoose from "mongoose";
const PORT = process.env.PORT || 3000;
main().catch(err => console.log(err));
async function main() {
    await mongoose.connect(process.env.DATABASE_URL);
    // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
    app.listen(PORT, () => {
        console.log(`Example app listening on port ${PORT}`);
    });
}
//# sourceMappingURL=server.js.map