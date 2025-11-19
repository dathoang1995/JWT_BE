import express from "express";
import "dotenv/config";
import configViewEngine from "./config/configViewEngine.js";
import initWebRoutes from "./routes/web.js";
import initApiRoutes from "./routes/api.js";
import connection from "./config/connection.js";
// import configCors from "./config/configCors.js";
import cors from "cors";
import { createJwt, verifyToken } from "./middleware/jwtAction.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
// configCors(app);

// test jwt
createJwt();
let decoded= verifyToken(
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiZGV2IiwiYWRkcmVzcyI6IkROIGNpdHkiLCJpYXQiOjE3NjE5MjgyOTV9.gKy6LmqQ8XbxLs7IjWkfB8JiXoa7W_xrnuNRSYUc7zk.eyJuYW1lIjoiZGV2IiwiYWRkcmVzcyI6IkROIGNpdHkiLCJpYXQiOjE3NjE5Mjc5MTB9.929CVTloUs_5hVW_vUEctpp7ssEeyPtwk6uCgVOi2u4eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiZGV2IiwiYWRkcmVzcyI6IkROIGNpdHkiLCJpYXQiOjE3NjE5MjgyNDV9.fBXbXFoUetHtw9-xTjsPUGjUTQUWCqhx97tx4pjiLHc"
);
console.log(decoded);

initWebRoutes(app);
initApiRoutes(app);
configViewEngine(app);
connection();

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
