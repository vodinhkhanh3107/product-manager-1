const accountModel = require("../../models/account-model");
const roleModel = require("../../models/roles.model");


module.exports.auth = async (req, res, next) => {
  const find = {
    deleted: false,
    token: req.cookies.token,
  };
  const user = await accountModel.findOne(find);
  if (req.cookies.token && user) {
    const role = await roleModel.findOne({_id: user.role_id});
    res.locals.role = role;
    res.locals.user = user;

    next();
  } else {
    res.redirect("/admin/auth/login");
  }
};
