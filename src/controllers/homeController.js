const connection = require('../config/database');


const getHomepage = (req, res) => {

    return res.render('home.ejs');


}

const getABC = (req, res) => {
    res.send('Hello from ABC Controller!');
}
const getPublic = (req, res) => {

    // res.send('Hello World vs Hoi Dan IT & Eric! & nodemon');
    res.render("sample.ejs")
};


const postCreateUser = (req, res) => {
    res.send('Create a new user');
}


module.exports = {
    getHomepage
    , getABC
    , getPublic
    , postCreateUser

}