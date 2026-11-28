const taskModel = require('../models/taskModel');

async function getAll(req, res) {
    const tasks = await taskModel.getAllTasks();
    res.render('pages/index', {tasks});
}

async function getAddForm(req, res) {
    res.render('pages/add');
}

async function postAdd(req, res) {
    const { title, content, state } = req.body;
    await taskModel.addTask(title, content, state);
    res.redirect('/');
}

async function getEditFrom(req, res) {
    const task = await taskModel.getTaskById(req.params.id);
    res.render('pages/edit', { task });
}

async function postEdit(req, res) {
    const { title, content, state } = req.body;
    await taskModel.updateTask(req.params.id, title, content, state);
    res.redirect('/');
}

async function deleteTask(req, res) {
    await taskModel.deleteTask(req.params.id);
    res.redirect('/')
}

module.exports = {getAll, getAddForm, postAdd, getEditFrom, postEdit, deleteTask};