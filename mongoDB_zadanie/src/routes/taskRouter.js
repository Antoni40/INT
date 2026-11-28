const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.get('/', taskController.getAll);
router.get('/add', taskController.getAddForm);
router.post('/add', taskController.postAdd);
router.get('/edit/:id', taskController.getEditFrom);
router.post('/edit/:id', taskController.postEdit);
router.post('/delete/:id', taskController.deleteTask);

module.exports = router;