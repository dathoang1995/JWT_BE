import db from "../models/index.js";

const getGroupWithRole = async (user) => {
  let roles = await db.Group.findOne({
    where: user.groupId,
    include: { model: db.Role, attributes:['id', 'url', 'description'], through: {attributes: []} },
    
  });
  return roles ? roles : {};
};

export default getGroupWithRole;
