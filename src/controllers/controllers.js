import userService from "../services/userService.js";

 const getHomePage = (req, res) => {
  return res.render("homePage.ejs");
};

 const getListUser = async (req, res) => {
  const allUser = await userService.getUserService();
  return res.render("user.ejs", { allUser });
};

 const createUser = async (req, res) => {
  let email = req.body.email;
  let password = req.body.password;
  await userService.createUserService(email, password);
  return res.redirect("/user");
};

 const deleteUser = async (req, res) => {
  let id = req.params.id;
  await userService.userDelete(id);
  return res.redirect("/user");
};


 const getUserUpdate = async(req, res)=>{
  let id = req.params.id
 let dataUserUpdate= await userService.getUserUpdateService(id)


return res.render('update.ejs', {dataUserUpdate})
}

 const updateUser = async (req, res) => {
  let email = req.body.email;
  let id = req.body.id;
  console.log('check id:', id);
  await userService.userUpdateService( email, id ); 
  return res.redirect("/user");
};


export default {getHomePage, getListUser, createUser, deleteUser, getUserUpdate, updateUser};