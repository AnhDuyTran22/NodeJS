const express = require('express'); // CommonJS
const router = express.Router();
const { postHandRemoveUser, getHomepage, getABC, getPublic, postCreateUser, getCreatePage, getUpdatePage, postUpdateUser, postDeleteUser } = require('../controllers/homeController');

// router.Method('/route',handler  )

// Khai báo route
router.get('/', getHomepage);
router.get('/abc', getABC);
router.get('/public', getPublic);

router.get('/create', getCreatePage);
router.get('/update/:id', getUpdatePage);

router.post('/create-user', postCreateUser);
router.post('/Update-user', postUpdateUser);
router.post('/Delete-user/:id', postDeleteUser);
router.post('/Delete-user', postHandRemoveUser);


module.exports = router;
