
module.exports.index = async(req, res) => {
  
  res.render("client/pages/home/index", {
    title: "Trang chủ",
    message: "Trang chủ",
    treeCategory: res.locals.tree
  });
}