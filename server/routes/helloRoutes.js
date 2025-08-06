const express = require('express');
const router = express.Router();
const controller = require('../controllers/helloController');

router.get('/message', controller.getMessage);
router.get('/hello', controller.sayHello);

module.exports = router;