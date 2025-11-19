import express from "express";
import { handleRegister, handleLogin } from "../controllers/apiController.js";
import groupController from "../controllers/groupController.js";
import userController from "../controllers/userController.js";
const router = express.Router();

const initApiRoutes = (app) => {
  router.post("/login", handleLogin);
  router.post("/register", handleRegister);


  router.get('/user/read', userController.read)
  router.post('/user/create', userController.create)
  router.put('/user/update', userController.update)
  router.delete('/user/delete', userController.deleteFc)



  router.get('/group/read', groupController.read)

  return app.use("/api/v1", router);
};

export default initApiRoutes;
