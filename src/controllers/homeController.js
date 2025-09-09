const connection = require('../config/database');
const { getAllUsers, getUserById, updateUserById, deleteUserById } = require('../services/CRUDService');


const getHomepage = async (req, res) => {
    let results = await getAllUsers();
    return res.render('home.ejs', { listUsers: results });

}




const getABC = (req, res) => {
    res.send('Hello from ABC Controller!');
}
const getPublic = (req, res) => {

    // res.send('Hello World vs Hoi Dan IT & Eric! & nodemon');
    res.render("sample.ejs")
};


const postCreateUser = async (req, res) => {

    let email = req.body.email;
    let name = req.body.name;
    let city = req.body.city;
    let userId = req.body.userId;
    console.log('>>> email= : ', email, 'name= ', name, 'city= ', city, 'userId= ', userId);


    // let [result, fields] = await connection.query(
    //     `INSERT INTO Users (email, name, city) 
    //     VALUES (?, ?, ?)`, [email, name, city]
    // );
    // res.send('User Update successfully!');


    // res.send('User Update successfully!');




}

const getCreatePage = (req, res) => {

    return res.render('create.ejs');
}

const getUpdatePage = async (req, res) => {
    const userId = req.params.id;
    let user = await getUserById(userId);


    return res.render('edit.ejs', { userEdit: user }); // x <- y

}

const postUpdateUser = async (req, res) => {
    let email = req.body.email;
    let name = req.body.name;
    let city = req.body.city;
    let userId = req.body.userId;
    await updateUserById(email, name, city, userId);
    res.redirect('/'); // quay về trang home sau khi tạo user
    // return res.render('create.ejs');
}

const postDeleteUser = async (req, res) => {
    const userId = req.params.id;
    let user = await getUserById(userId);

    // render delete confirmation page
    return res.render('delete.ejs', { userEdit: user });
}

const postHandRemoveUser = async (req, res) => {
    const id = req.body.userId

    await deleteUserById(id)
    res.redirect('/')
}

module.exports = {
    getHomepage
    , getABC
    , getPublic
    , postCreateUser
    , getCreatePage
    , getUpdatePage
    , postUpdateUser
    , postDeleteUser
    , postHandRemoveUser

}