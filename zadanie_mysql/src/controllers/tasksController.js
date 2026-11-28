const tasksModel = require('../models/tasksModel');

function index(req, res) {
    tasksModel.getAllTasks((error, tasks) => {
        if(error) {
            return res.status(500)
                .send('Error retriving tasks: ' + error);
        }
        res.render("pages/index", {tasks})
    });
}

function newForm(req, res) {
    res.render("pages/new");
}

function add(req, res) {
    const {title, description, state} = req.body;
    tasksModel.addTask(title, description, state, (error) => {
        if(error) {
            return res.status(500).send(
                'Error adding task: ' + error
            )
        }
        res.status(300).redirect('/');
    })
}

function remove(req, res) {
    const {id} = req.params;
    tasksModel.removeTask(id, (error) => {
        if (error) {
            return res.status(500).send(
                'Error removing task: ' + error
            );
        }
        res.status(300).redirect('/');
    })
}

function editGet(req, res) {
    const {id} = req.params;
    tasksModel.getTask(id, (error, tasks) => {
        if (error) {
            return res.status(500).send(
                'Error retrieving task: ' + error
            )
        }
        const task = {id: id, ...tasks[0]};
        res.render('pages/edit', {task});
    })
}

function editPost(req, res) {
    const {id} = req.params;
    const {title, description, state} = req.body;
    tasksModel.updateTask(id, title, description, state, (error) => {
        if (error) {
            return res.status(500).send(
                'Error updating task: ' + error
            );
        }
        res.status(300).redirect('/');
    })
}

module.exports = {index, newForm, add, remove, editGet, editPost};