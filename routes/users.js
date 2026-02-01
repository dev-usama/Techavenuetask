var express = require('express');
var router = express.Router();
router.use(express.json());
var tasks = [];

// Get all tasks
router.get('/', function(req, res, next) {
  const responseJSON = tasks.map(task =>
    Object.fromEntries(task)
  );
  res.status(200).json(responseJSON);
});

// Get a specific task by ID
router.get('/:id', function(req, res, next) {
  for (let task of tasks) {
    if (task.get(parseInt(req.params.id))) {
      res.status(200).json(Object.fromEntries(task));
    }
  }
  res.status(404).send('Task not found');
});

router.post('/', function(req, res, next) {
  let ID = tasks.length;
  let temp = new Map();
  temp.set(ID, req.body);
  tasks.push(temp);
  res.status(201).send("Task created successfully with ID " + ID);
});

router.put('/:id', function(req, res, next) {
  for(let i=0; i < tasks.length; i++) {
    if (tasks[i].get(parseInt(req.params.id))) {
      tasks[i] = new Map().set(parseInt(req.params.id), req.body);
      res.status(200).send("Task updated successfully with ID " + req.params.id);
    }
  }
});

router.delete('/:id', function(req, res, next) {
  for(let i = 0; i < tasks.length; i++) {
    if (tasks[i].get(parseInt(req.params.id))) {
      tasks.splice(i, 1);
      break;
    }
  }
  res.status(200).send("Task deleted successfully");
});

module.exports = router;
