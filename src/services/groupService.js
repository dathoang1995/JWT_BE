import db from "../models/index.js";

const getGroup = async () => {
  try {
    let data = await db.Group.findAll();

    return {
      EM: "get group success",
      EC: 0,
      DT: data,
    };
  } catch (error) {
    console.log(error);
    return {
      EM: "somethings wrongs service",
      EC: -1,
      DT: [],
    };
  }
};

export default {getGroup};
