const express = require('express');

const router = express.Router();
const tasksController = require('../controllers/tasksController');

router.get('/', tasksController.index);
router.get('/new', tasksController.newForm);
router.get('/remove/:id', tasksController.remove);
router.get('/edit/:id', tasksController.editGet);
router.post('/new', tasksController.add);
router.post('/edit/:id', tasksController.editPost);

module.exports = router;