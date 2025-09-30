
const pathAdmin = require("../../config/system");
const routerDashboard = require("./dashboard.route");
const routerProducts = require("./products.route");

module.exports = (app) => {
    
    app.use(pathAdmin.prefixAdmin + "/dashboard",routerDashboard);
    app.use(pathAdmin.prefixAdmin + "/products",routerProducts);

}




