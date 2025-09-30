const Products = require("../../models/product.model");
const filterStatusHelper = require("../../helpers/filterStatus");
const prefixAdmin = require("../../config/system").prefixAdmin;
// [GET] /admin/products
module.exports.index = async (req, res) => {
  

  let find = {
    deleted: false,
  };

  // Phân trang

  let setPagination = {
    currentPage: Number(req.query.page),
    limit: 4,
  };

  const totalProduct = await Products.countDocuments();
  const totalPage = Math.floor(totalProduct / setPagination.limit);

  setPagination.skip = (setPagination.currentPage - 1) * setPagination.limit;
  setPagination.totalPage = totalPage;

  //End Phân trang

  // Lọc
  let button = filterStatusHelper();

  if (req.query.status) {
    const index = button.findIndex((item) => item.status == req.query.status);
    button[index].class = "btn-success";
    find.status = req.query.status;
    console.log(find);
  } else {
    button[0].class = "btn-success";
  }

  // End Lọc

  const products = await Products.find(find)
    .sort({position: "desc"})
    .limit(setPagination.limit)
    .skip(setPagination.skip);
  // Tìm kiếm
  const newProduct = products.filter((item) => {
    return item.title.toLowerCase().includes(req.query.keyword);
  });

  // End Tìm kiếm

  res.render("admin/pages/products/index", {
    title: "Danh sách sản phẩm",
    message: "Danh sách sản phẩm",
    data: req.query.keyword ? newProduct : products,
    button,
    setPagination,
    messages: req.flash('success') 

  });
};

// [PATCH] /admin/products/change-product
module.exports.changeProduct = async (req, res) => {
  const status = req.params.status === "active" ? "inactive" : "active";
  const id = req.params.id;

  await Products.updateOne({ _id: id }, { status });
  
  
  req.flash('success', 'Cập nhật trạng thái thành công!!!');
  const back = req.get("Referer");
  
  res.redirect(back);
};

// [PATCH] /admin/products/change-many
module.exports.changeMany = async (req, res) => {
  let status = req.body.type;
  const ids = req.body.ids.split(",");
  switch (status) {
    case "active":
      status = "active";
      await Products.updateMany(
        { _id: { $in: ids } },
        {
          status,
        }
      );
      req.flash('success', `Cập nhật trạng thái hoạt động ${ids.length} sản phẩm thành công!!!`);

      break;
    case "inactive":
      status = "inactive";
      await Products.updateMany(
        { _id: { $in: ids } },
        {
          status,
        }
      );
      req.flash('success', `Cập nhật trạng thái dừng hoạt động ${ids.length} sản phẩm thành công!!!`);

      break;
    case "delete-many":
      await Products.updateMany(
        { _id: { $in: ids } },
        {
          deleted: true,
        }
      );
      req.flash('success', `Xóa thành công ${ids.length} sản phẩm!!!`);

      break;
    case "change-position":
      for (let item of ids) {
        const id = item.split("-")[0];
        const position = Number(item.split("-")[1]);

        await Products.updateOne({ _id: id }, { position });
      }
      req.flash('success', `Thay đổi vị trí ${ids.length} sản phẩm thành công!!!`);

      break;
    default:
      break;
  }

  const back = req.get("Referer");
  res.redirect(back);
};

// [PATCH] /admin/products/delete-product
module.exports.deleteProduct = async (req, res) => {
  console.log(req.params);
  const id = req.params.id;
  // console.log(id)
  await Products.updateOne(
    { _id: id },
    {
      deleted: true,
      deleteAt: new Date(),
    }
  );
  const back = req.get("Referer");
  res.redirect(back);
};


// [GET] /admin/products/create

module.exports.create = (req,res) => {

  res.render("admin/pages/products/create-product",{
    title: "Thêm mới",
    message: "Trang thêm mới",
    messages: req.flash('error')
  })
}

// [POST] /admin/products/create-post
module.exports.createPost = async(req,res) => {
  

  req.body.price = Number(req.body.price);
  req.body.discountPercentage = Number(req.body.discountPercentage);
  req.body.stock = Number(req.body.stock);
  req.body.thumbnail = "/uploads/" + req.file.filename;

  if(req.body.position === ""){
    const countProduct = await Products.countDocuments();
    req.body.position = countProduct;
  }
  else{

    req.body.position = Number(req.body.position);
  }
  
  const products = new Products(req.body);
  await products.save();
  req.flash("success","Thêm mới sản phẩm thành công!!!");
  res.redirect(`${prefixAdmin}/products`)
  
}


module.exports.edit = async(req,res) => {
  // console.log(req.params.id);

  const find = {
    deleted: false,
    _id: req.params.id
  }

  const product = await Products.findOne(find);
  console.log(product)

  res.render("admin/pages/products/edit-product",{
    title: "Trang chỉnh sửa",
    message: "Trang chỉnh sửa",
    data: product,
    messages: req.flash('error')
  })
}


module.exports.editPost = async(req,res) => {
  // console.log(req.file)
  // console.log(req.body)

  const id = req.params.id;
  req.body.price = Number(req.body.price);
  req.body.discountPercentage = Number(req.body.discountPercentage);
  req.body.stock = Number(req.body.stock);
  if(!req.file) {

    req.body.thumbnail = "";
  }
  else{

    req.body.thumbnail = "/uploads/" + req.file.filename;
  }
  req.body.position = Number(req.body.position);
  
  
  await Products.updateOne({_id: id},req.body);

  req.flash("success","Cập nhật sản phẩm thành công!!!")
  res.redirect(`${prefixAdmin}/products`)
  // res.send("OK");
}