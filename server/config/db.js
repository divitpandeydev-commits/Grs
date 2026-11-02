const mongoose = require('mongoose')

const mongoDB = () => {
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("Database Connected");
    }).catch((err) => {
        console.log(err);
        console.log("Database not Connected");
    });
};

module.exports = mongoDB;
