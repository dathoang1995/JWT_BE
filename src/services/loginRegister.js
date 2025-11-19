import db from "../models/index.js";

import bcrypt from "bcryptjs";
import getGroupWithRole from "./JWTService.js";

export const validateEmail = async (email) => {
  // handle email exist
  const checkEmail = await db.User.findOne({ where: { email } });
  if (checkEmail) {
    return true;
  }
  return false;
};

export const validatePassword = async (password) => {
  // handle password exist
  const checkPassword = await db.User.findOne({ where: { password } });
  if (checkPassword) {
    return true;
  }
  return false;
};

const registerUser = async (rawDataUser) => {
  try {
    // check email, password are exist
    let isEmailExist = await validateEmail(rawDataUser.email);
    if (isEmailExist) {
      return {
        EM: "the email is exist",
        EC: 1,
      };
    }

    let isPasswordExist = await validatePassword(rawDataUser.password);
    if (isPasswordExist) {
      return {
        EM: "the password is exist",
        EC: 1,
      };
    }

    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(rawDataUser.password, salt);

    //create data to database
    await db.User.create({
      email: rawDataUser.email,
      password: hashPassword,
      groupId: 4,
    });

    return {
      EM: "create user is successfully!",
      EC: 0,
    };
  } catch (error) {
    console.log(error);
    return {
      EM: "somethings wrongs in service",
      EC: 2,
    };
  }
};

const checkEmailLogin = async (emailLogin) => {
  const checkEmail = await db.User.findOne({ where: { emailLogin } });
  if (!checkEmail) {
    return false;
  }
  return true;
};

const checkPasswordLogin = (passwordLogin, hashPassword) => {
  return bcrypt.compareSync(passwordLogin, hashPassword); // boolean
};

const userLoginService = async (rawsData) => {
  try {
    // find user from db
    const user = await db.User.findOne({ where: { email: rawsData.email } });
    if (user) {
      // check password
      let isCorrectPassword = checkPasswordLogin(rawsData.password, user.password);
      if (isCorrectPassword === true) {
        // test roles
      let role=  await getGroupWithRole(user);

        return {
          EM: "ok",
          EC: 0,
          DT: {
            access_token: "", 
            role
          },
        };
      }
    }

    {
      return {
        EM: "somethings wrongs ",
        EC: 2,
      };
    }
  } catch (error) {
    console.log(error);
    return {
      EM: "somethings wrongs in service",
      EC: 2,
    };
  }
};
export default { registerUser, userLoginService };
