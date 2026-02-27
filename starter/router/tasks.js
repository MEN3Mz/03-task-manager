const express = require('express');
const router = express.Router();

const {
    gettasks,
    createtask,
    gettask,
    updatetask,
    deletetask
} = require('../controller/tasks');

router.route('/').get(gettasks).post(createtask);

router.route('/:id').get(gettask).patch(updatetask).delete(deletetask);

module.exports = router;