import apiService from "../services/apiService.js";

const read = async (req, res) => {
  try {
    if (req.query.page && req.query.limit) {
      let page = req.query.page;
      let limit = req.query.limit;
      let data = await apiService.getUserWithPaginate(+page, +limit);
      return res.json({
        EM: data.EM,
        EC: data.EC,
        DT: data.DT,
      });
    } else {
      let data = await apiService.getAllUser();
      return res.json({
        EM: data.EM,
        EC: data.EC,
        DT: data.DT,
      });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      EM: "error from server",
      EC: "-1",
      DT: "",
    });
  }
};

const create = async (req, res) => {
  try {
    let data = await apiService.createNewUser(req.body);
    return res.json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    console.log(error);
    return res.status(501).json({
      EM: "error from server",
      EC: "-1",
      DT: "",
    });
  }
};

const update = async (req, res) => {
  try {
    let data = await apiService.updateUser(req.body);
    return res.json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      EM: "error from server",
      EC: "-1",
      DT: "",
    });
  }
};

const deleteFc = async (req, res) => {
  try {
    let id = req.body.id;
    let data = await apiService.deleteUser(id);
    return res.status(201).json({
      EM: data.EM,
      EC: data.EC,
      DT: data.DT,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      EM: "error from server",
      EC: "-1",
      DT: "",
    });
  }
};

export default { read, create, update, deleteFc };
