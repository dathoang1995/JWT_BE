import jwt from "jsonwebtoken";
import "dotenv/config";

const createJwt = () => {
  let payload = { name: "dev", address: "DN city" };
  let key = process.env.JWT_SECRET;
  let token = null;
  try {
    let token = jwt.sign(payload, key);
    console.log("check token:", token);
  } catch (error) {
    console.log(error);
  }
  return token;
};

const verifyToken = (token) => {
  let key = process.env.JWT_SECRET;
  let data = null;
  try {
    let decoded = jwt.verify(token, key);
    data = decoded;
  } catch (error) {
    console.log(error);
  }
  return data;
};

export { createJwt, verifyToken };
