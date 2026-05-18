const Employee = require('../models/Employee');

const addEmployee = async (req, res, next) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;

    if (!name || !email || !department || performanceScore === undefined || experience === undefined) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee with this email already exists' });
    }

    const employee = await Employee.create({
      name,
      email,
      department,
      skills: skills || [],
      performanceScore,
      experience
    });

    res.status(201).json(employee);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Validation Error', details: error.errors });
    }
    next(error);
  }
};

const getEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find({});
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

const searchEmployee = async (req, res, next) => {
  try {
    const { department, name } = req.query;
    let query = {};
    
    if (department) {
      query.department = { $regex: department, $options: 'i' };
    }
    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }
    
    const employees = await Employee.find(query);
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

module.exports = { addEmployee, getEmployees, searchEmployee };
