import db from "../models/index.js";
import bcrypt from "bcryptjs";
import { validateEmail, validatePassword } from "./loginRegister.js";

const getAllUser = async () => {
  try {
    let users = await db.User.findAll({
      raw: true,
      attributes: ["id", "email"],
      include: { model: db.Group, attributes: ["name", "description"] },
      nest: true,
    });

    if (users) {
      console.log("check users:", users);
      return {
        EM: "get users success",
        EC: 0,
        DT: users,
      };
    } else {
      return {
        EM: " users empty",
        EC: -1,
        DT: [],
      };
    }
  } catch (error) {
    console.log(error);
    return {
      EM: "some thing wrongs",
      EC: -1,
      DT: [],
    };
  }
};

const getUserWithPaginate = async (page, limit) => {
  try {
    let offset = (page - 1) * limit;
    const { count, rows } = await db.User.findAndCountAll({
      offset: offset,
      limit: limit,
      attributes: { exclude: ["password"] },
      order: [["id", "DESC"]],
    });

    let totalPages = Math.ceil(count / limit);
    let data = {
      totalRows: count,
      totalPages: totalPages,
      users: rows,
    };
    return {
      EM: "get user for pagination success",
      EC: 0,
      DT: data,
    };
  } catch (error) {
    console.log(error);
    return {
      EM: "some thing wrongs",
      EC: -1,
      DT: [],
    };
  }
};

const createNewUser = async (data) => {
  try {
    // check email, password are exist
    let isEmailExist = await validateEmail(data.email);
    if (isEmailExist) {
      return {
        EM: "the email is exist",
        EC: 1,
      };
    }

    let isPasswordExist = await validatePassword(data.password);
    if (isPasswordExist) {
      return {
        EM: "the password is exist",
        EC: 1,
      };
    }

    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(data.password, salt);
    await db.User.create({ ...data, password: hashPassword });
    return {
      EM: "create user success",
      EC: 0,
      DT: [],
    };
  } catch (error) {
    console.log(error);
  }
};

const updateUser = async (data) => {
  try {
    if (!data.groupID) {
      return {
        EM: "some thing wrongs",
        EC: -1,
        DT: "groupID",
      };
    }
    let user = await db.User.findOne({
      where: {
        id: data.id,
      },
    });
    if (user) {
      // update
     await user.update({
        username: data.username,
        phone: data.phone,
        groupID: data.groupID,
      });
      user.save({});
      return {
        EM: "update success",
        EC: 0,
        DT: "",
      };
    } else {
      //not found user
      console.log(error);
      return {
        EM: "user not found",
        EC: -1,
        DT: [],
      };
    }
  } catch (error) {
    console.log(error);
  }
};

const deleteUser = async (id) => {
  try {
    let user = await db.User.findOne({
      where: {
        id: id,
      },
    });

    if (user) {
      await user.destroy();
      return {
        EM: "delete user success",
        EC: 0,
        DT: [],
      };
    } else {
      return {
        EM: "user not exist",
        EC: -1,
        DT: [],
      };
    }
  } catch (error) {
    console.log(error);
    return {
      EM: "some thing wrongs",
      EC: -1,
      DT: [],
    };
  }
};
export default { getAllUser, createNewUser, updateUser, deleteUser, getUserWithPaginate };
