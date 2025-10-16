const Products = require("../../models/product.model");

module.exports.index = async (req, res) => {
  const find = {
    deleted: false,
    status: "active"
  }
  const products = await Products.find(find);
  
  res.render("client/pages/products/index", {
    title: "Trang san pham",
    message: "Danh sách sản phẩm",
    data: products,
    treeCategory: res.locals.tree
  });

}

module.exports.edit = (req,res) => {

  res.send("Trang chinh sửa");
}