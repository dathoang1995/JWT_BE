import loginRegister from "../services/loginRegister.js";

export const handleRegister = async (req, res) => {
  let rawDataUser = req.body;
  // validate email, password
  try {
    if (!rawDataUser.email || !rawDataUser.password) {
      return res.json({
        EM: "missing required parameters",
        ER: "1",
        DT: "",
      });
    }

    if (rawDataUser.password && rawDataUser.password.length < 4) {
      return res.json({
        EM: "Password must have more than 6 letters",
        ER: "1",
        DT: "",
      });
    }

    // service xu ly
    let data = await loginRegister.registerUser(rawDataUser);
    return res.json({
      EM: data.EM,
      EC: data.EC,
      DT: "",
    });
  } catch (error) {
    return res.status(500).json({
      EM: "error from server",
      EC: "-1",
      DT: "",
    });
  }

  return;
};

export const handleLogin = async (req, res) => {
  try {
    let rawsData = req.body;
    let data = await loginRegister.userLoginService(rawsData);
    return res.status(200).json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    console.log(error);
  }
};
