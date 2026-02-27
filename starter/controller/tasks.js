const Task = require('../models/Task');
const gettasks = async(req, res) => {
    try {
        const tasks = await Task.find({});
        res.status(200).json({ tasks });
    } catch (error) {
        res.status(500).json({ msg: error });
    }
}
const createtask = async(req, res) => {
    try {
        const task = await Task.create(req.body);
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ msg: error });
    }
}
const gettask = async(req, res) => {
    try {
        const { id: taskID } = req.params;
        const task = await Task.findOne({ _id: taskID });
        if (!task) {
            return res.status(404).json({ msg: `No task with id ${taskID}` });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ msg: error });
    }
}

const deletetask = async(req, res) => {
    try {
        const { id: taskID } = req.params;
        const task = await Task.findOneAndDelete({ _id: taskID });
        if (!task) {
            return res.status(404).json({ msg: `No task with id ${taskID}` });
        }
        res.status(200).json({ msg: `Task with id ${taskID} deleted successfully` });
    } catch (error) {
        res.status(500).json({ msg: error });
    }
}

const updatetask = async(req, res) => {
    try {
        const { id: taskID } = req.params;
        const task = await Task.findByIdAndUpdate(taskID, req.body, {
            new: true,
            runValidators: true
        });
        if (!task) {
            return res.status(404).json({ msg: `No task with id ${taskID}` });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ msg: error });
    }
}
module.exports = {
    gettasks,
    createtask,
    gettask,
    updatetask,
    deletetask
}