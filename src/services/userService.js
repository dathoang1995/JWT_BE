// Get the client
// import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import db from "../models/index.js";

// // Create the connection to database
// const connection = await mysql.createConnection({
//   host: "localhost",
//   user: "root",
//   database: "jwt",
// });

const getUserService = async () => {
  // const [rows, fields] = await connection.execute("SELECT * FROM user ");
  const rows = await db.User.findAll();
  return rows;
};

const createUserService = async (email, password) => {
  const salt = await bcrypt.genSalt(10);
  const hashPassword = await bcrypt.hash(password, salt);
  try {
    await db.User.create({ email: email, password: hashPassword });
  } catch (error) {
    console.log("lỗi tạo user", error);
  }
};

const userDelete = async (id) => {
  // const [rows, fields] = await connection.execute(" DELETE FROM user WHERE id=? ", [id]);
  await db.User.destroy({
    where: {
      id: id,
    },
  });
};

const getUserUpdateService = async (id) => {
  // const [rows, fields] = await connection.execute("SELECT * FROM user WHERE id=?", [id]);
  const user = await db.User.findOne({ where: { id: id } });
  let userID;
  if (user) {
    userID = user.toJSON();
  }
  return userID;
};
const userUpdateService = async (email, id) => {
  // const [rows, fields] = await connection.execute(" UPDATE user SET email=? WHERE id=?", [email, id]);
  await db.User.update(
    { email: email },
    {
      where: {
        id: id,
      },
    }
  );
};

export default { getUserService, createUserService, userDelete, getUserUpdateService, userUpdateService };
