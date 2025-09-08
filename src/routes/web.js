const express = require('express'); // CommonJS
const router = express.Router();
const { getHomepage, getABC, getPublic, postCreateUser } = require('../controllers/homeController');

// router.Method('/route',handler  )

// Khai báo route
router.get('/', getHomepage);
router.get('/abc', getABC);
router.get('/public', getPublic);


router.post('/create-user', postCreateUser);

module.exports = router;
