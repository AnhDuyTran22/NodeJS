const connection = require('../config/database');
const { getAllUsers } = require('../services/CRUDService');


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
    console.log('>>> email= : ', email, 'name= ', name, 'city= ', city);
    // let{email,name,city} = req.body;


    // connection.query(
    //     `INSERT INTO Users (email, name, city) VALUES (?, ?, ?)`,
    //     [email, name, city],
    //     function (err, results) {
    //         if (err) {
    //             console.error(err);
    //             return res.status(500).send('Error creating user');
    //         }

    //         console.log(results);
    //         res.send('User created successfully!');
    //     }
    // );

    let [result, fields] = await connection.query(
        `INSERT INTO Users (email, name, city) 
        VALUES (?, ?, ?)`, [email, name, city]
    );
    res.send('User created successfully!');


    // const [results, fields] = await connection.query('select * from Users');
    // console.log('>>> check results: ', results);

}

const getCreatePage = (req, res) => {

    return res.render('create.ejs');
}

module.exports = {
    getHomepage
    , getABC
    , getPublic
    , postCreateUser
    , getCreatePage

}