var express = require('express');
var router = express.Router();
router.use(express.json());
var tasks = [];

// Get all tasks
router.get('/', function(req, res, next) {
  res.status(200).json(tasks);
});

// Get a specific task by ID
router.get('/:id', function(req, res, next) {
  for (let task of tasks) {
    if (task.id === parseInt(req.params.id)) {
      return res.status(200).json(task);
    }
  }
  res.status(404).send('Task not found');
});

router.post('/', function(req, res, next) {
  let ID = tasks.length;
  tasks.push({ID: JSON.stringify(req.body)});
  res.status(201).json({ id: sizeOfTasks });
});

router.put('/:id', function(req, res, next) {
  for(let task of tasks) {
    if (task.id === parseInt(req.params.id)) {
      task = JSON.parse(req.body);
      return res.status(200).json(task);
    }
  }
});

router.delete('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;
