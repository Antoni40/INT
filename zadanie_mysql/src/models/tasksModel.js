const db = require('../data/connection');

function getAllTasks(callback) {
    db.query('SELECT * FROM tasks', callback);
}
function addTask(title, description, state, callback) {
    const query = 'INSERT INTO tasks (title, description, state) VALUES (?, ?, ?)';
    db.query(query, [title, description, state], callback);
}
function removeTask(id, callback) {
    const query = 'DELETE FROM tasks WHERE id = ?';
    db.query(query, [id], callback);
}
function getTask(id, callback) {
    const query = 'SELECT title, description, state FROM tasks WHERE id = ?';
    db.query(query, [id], callback);
}
function updateTask(id, title, description, state, callback) {
    const query = 'UPDATE tasks SET title = ?, description = ?, state = ? WHERE id = ?';
    db.query(query, [title, description, state, id], callback);
}

module.exports = { getAllTasks, addTask, removeTask, getTask, updateTask };