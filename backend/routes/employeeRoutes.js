const express = require('express');
const router = express.Router();
const { addEmployee, getEmployees, searchEmployee } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

// Note: Applying protect middleware means you must send a valid JWT in the Authorization header
router.post('/', protect, addEmployee);
router.get('/', protect, getEmployees);
router.get('/search', protect, searchEmployee);

module.exports = router;
