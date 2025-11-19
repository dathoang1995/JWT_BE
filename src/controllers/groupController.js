import groupService from '../services/groupService.js'
const read=async(rea, res)=>{
  try {
  let data= await groupService.getGroup()
   return res.status(200).json({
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
}

export default {read}