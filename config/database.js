const mongoose = require('mongoose');

module.exports.connect = () => {
    try{
        mongoose.connect(process.env.MONGO_URL);
        console.log("Connect Sucess!!!");
    }
    
    catch(error) {
        console.log("Fail !!!")
    }

}



