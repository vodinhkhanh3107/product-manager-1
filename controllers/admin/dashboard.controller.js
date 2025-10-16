// [GET] /admin/dashboard

module.exports.index = (req,res) => {
    
    res.render("admin/pages/dashboard/index",{
        title: "Trang dashboard",
        message: "Trang tổng quan",
        messages: req.flash("success")
    })
}