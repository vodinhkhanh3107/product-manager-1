const routerProduct = require("./product.route");
const routerHome = require("./home.route");
const treeCategoryMiddleware = require("../../middlewares/client/treeCategory-middleware");

module.exports = (app) => {
  app.use(treeCategoryMiddleware.treeCategory)
  app.use("/",routerHome);
  
  app.use("/products",routerProduct);
  
}


