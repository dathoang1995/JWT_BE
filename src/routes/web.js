import express from "express";
// import { getHomePage } from "../controllers/controllers.js";
import controllers from "../controllers/controllers.js";

const router = express.Router();

const initWebRoutes = (app) => {
  router.get("/", controllers.getHomePage);
  router.get('/user', controllers.getListUser);
  router.post("/create-user", controllers.createUser)
  router.post("/delete-user/:id", controllers.deleteUser )
  router.get("/update-user/:id", controllers.getUserUpdate )
  router.post("/update-user", controllers.updateUser)

  return app.use("/", router);
};

export default initWebRoutes;
